# API Layer Design

> Design document for the Vue 3 + TypeScript + Vite client-side API layer
> (`app3`). Goal: centralize HTTP access, separate data concerns from UI
> components, and provide a typed, testable interface for all data fetching.

---

## 1. Motivation & Current State

### What exists today

- `src/components/data/Product.ts` — static, hard-coded `Product[]` and shared
  types (`Product`, `Gallery`, `Rating`, `categories`).
- `src/components/view/FecthFakeStore/Product.vue` — calls
  `https://fakestoreapi.com/products` **directly inside the component** using a
  raw `axios.get`, has its own local `Product` interface that duplicates the
  shape in `data/Product.ts`.
- `src/components/data/Student.ts` — empty placeholder.
- Views consume data via direct imports (`import { products } from .../Product`).

### Problems to solve

| Problem | Impact |
| --- | --- |
| API calls embedded in components | Not testable, not reusable, tight coupling to axios + URL. |
| Duplicated `Product` types | Divergence risk between Fake Store shape and local shape. |
| No central config (base URL, headers) | Hard to add auth, timeout, error handling. |
| No single place for error handling | Every caller re-implements `try/catch`. |
| Static data and remote data mixed | UI cannot know the source or toggle between them. |

### Design goals

1. Isolate all HTTP via a typed service layer.
2. Reuse domain types instead of duplicating them.
3. Provide one axios instance with consistent interceptors.
4. Standardize responses and error handling (Result wrapper).
5. Allow components to request either static or remote data behind one interface.
6. Be mockable / swappable (useful for tests and dev).

---

## 2. Recommended Folder Structure

Add a new `src/api/` tree, keeping `src/components/data/` for shared types and
static seed data:

```
src/
├── api/
│   ├── http/
│   │   ├── client.ts        # axios instance + interceptors
│   │   └── result.ts        # Result<T> wrapper + error helpers
│   ├── types/
│   │   └── index.ts         # re-export domain types
│   └── resources/
│       ├── productApi.ts    # Product resource endpoints
│       └── studentApi.ts    # Student resource endpoints
│
├── services/                # optional: data-source switch (static vs remote)
│   └── productService.ts
│
├── components/data/         # shared types + static seed data (existing)
│   ├── Product.ts
│   └── Student.ts
│
└── components/view/         # UI keeps only presentation logic
    ├── FecthFakeStore/Product.vue
    └── product/
```

> Keep domain types in `components/data/Product.ts` (already the source of
> truth) and have `api/types` re-export them so `api/resources` can import
> cleanly from one place.

---

## 3. HTTP Client (axios instance)

### `src/api/http/client.ts`

Responsibilities:

- Create one shared `axios.create({ ... })` instance.
- Configure `baseURL`, `timeout`, and default `headers`.
- Attach a **request interceptor** (auth token injection).
- Attach **response interceptor** (unwrap `data`, normalize errors).
- Export a typed `httpClient`.

```ts
// src/api/http/client.ts
import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
} from "axios";

export const API_BASE_URL: string =
  import.meta.env?.VITE_API_BASE_URL ?? "https://fakestoreapi.com";

// Request config keys we control.
interface ExtendedConfig extends AxiosRequestConfig {
  skipAuth?: boolean;
}

const httpClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// --- Request interceptor: inject auth token (unless skipped) ---
httpClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const cfg = config as InternalAxiosRequestConfig & ExtendedConfig;
    if (cfg.skipAuth !== true) {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response interceptor: unwrap data, normalize API errors ---
httpClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    const message = error?.response
      ? `Request failed (${error.response.status})`
      : error?.message ?? "Network error";
    return Promise.reject(new ApiError(message, error?.response?.status));
  }
);

export class ApiError extends Error {
  readonly status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export default httpClient;
```

---

## 4. Result Wrapper & Error Helpers

### `src/api/http/result.ts`

Standardize every API method to return a discriminated union `Result<T>`, so
callers use a single, predictable error-handling pattern.

```ts
// src/api/http/result.ts
import { ApiError } from "./client";

export type Result<T> =
  | { ok: true; data: T; status?: number }
  | { ok: false; error: ApiError };

export async function toResult<T>(
  promise: Promise<{ data: T } & { status?: number }>
): Promise<Result<T>> {
  try {
    const res = await promise;
    return { ok: true, data: res.data, status: res.status };
  } catch (e) {
    const error = e instanceof ApiError ? e : new ApiError(String(e));
    return { ok: false, error };
  }
}
```

Usage in a resource method (see §5):

```ts
return toResult<Product[]>(httpClient.get("/products"));
```

So the component does:

```ts
const result = await productApi.getAll();
if (result.ok) {
  products.value = result.data;
} else {
  error.value = result.error.message;
}
```

---

## 5. Resource API Modules ("the API")

Each resource is a small object exposing typed functions. All functions wrap the
shared http client and return a `Result<T>`.

### `src/api/resources/productApi.ts`

```ts
// src/api/resources/productApi.ts
import httpClient from "../http/client";
import { toResult, type Result } from "../http/result";
import type { Product } from "../types";

// ---- Payloads (define explicit request/response shapes) ----
export interface GetProductsQuery {
  limit?: number;
  sort?: "asc" | "desc";
  category?: string;
}

export const productApi = {
  /** GET /products — list all */
  async getAll(query?: GetProductsQuery): Promise<Result<Product[]>> {
    return toResult<Product[]>(
      httpClient.get<Product[]>("/products", { params: query })
    );
  },

  /** GET /products/:id — single product */
  async getById(id: number | string): Promise<Result<Product>> {
    return toResult<Product>(httpClient.get<Product>(`/products/${id}`));
  },

  /** GET /products/categories — distinct category names */
  async getCategories(): Promise<Result<string[]>> {
    return toResult<string[]>(httpClient.get<string[]>("/products/categories"));
  },

  /** GET /products/category/:category — filter by category */
  async getByCategory(category: string): Promise<Result<Product[]>> {
    return toResult<Product[]>(
      httpClient.get<Product[]>(`/products/category/${category}`)
    );
  },

  /** POST /products — create (maps payload to backend fields) */
  async create(input: ProductInput): Promise<Result<Product>> {
    return toResult<Product>(
      httpClient.post<Product>("/products", toBackendProduct(input))
    );
  },

  /** PUT /products/:id — full update */
  async update(id: number, input: ProductInput): Promise<Result<Product>> {
    return toResult<Product>(
      httpClient.put<Product>(`/products/${id}`, toBackendProduct(input))
    );
  },

  /** DELETE /products/:id */
  async remove(id: number): Promise<Result<void>> {
    return toResult<void>(httpClient.delete(`/products/${id}`));
  },
};

// ---- Mapping helpers keep UI types decoupled from backend wire format ----
type ProductInput = Pick<Product, "title" | "price" | "description" | "category" | "image">;

function toBackendProduct(input: ProductInput) {
  return {
    title: input.title,
    price: input.price,
    description: input.description,
    category: input.category,
    image: input.image,
  };
}
```

> Note: the local `Product` type in `data/Product.ts` is richer
> (gallery, rating, warranty, …) than Fake Store's wire format. A mapping layer
> (`fromBackendProduct`) is added at the service level (§6) to normalize remote
> responses into the domain type. Keep resource methods returning raw backend
> types when they differ, or normalize in the service.

### `src/api/resources/studentApi.ts` (stub pattern)

Because `Student.ts` is currently empty, define the intended contract:

```ts
// src/api/resources/studentApi.ts
import httpClient from "../http/client";
import { toResult, type Result } from "../http/result";
import type { Student } from "../types";

export const studentApi = {
  async getAll(): Promise<Result<Student[]>> {
    return toResult<Student[]>(httpClient.get<Student[]>("/students"));
  },
  async getById(id: number): Promise<Result<Student>> {
    return toResult<Student>(httpClient.get<Student>(`/students/${id}`));
  },
  async create(input: Omit<Student, "id">): Promise<Result<Student>> {
    return toResult<Student>(httpClient.post<Student>("/students", input));
  },
  async update(id: number, input: Partial<Student>): Promise<Result<Student>> {
    return toResult<Student>(
      httpClient.put<Student>(`/students/${id}`, input)
    );
  },
  async remove(id: number): Promise<Result<void>> {
    return toResult<void>(httpClient.delete(`/students/${id}`));
  },
};
```

---

## 6. Service Layer (optional data-source switch)

Provide a single entry the views call, so switching from "static seed data" to
"remote API" (or vice versa) is a one-line change and does not touch components.

### `src/services/productService.ts`

```ts
// src/services/productService.ts
import { products as staticProducts } from "../components/data/Product";
import { productApi } from "../api/resources/productApi";
import type { Product } from "../components/data/Product";

/** Global switch: 'static' plays in-memory data, 'api' hits the backend. */
const DATA_SOURCE: "static" | "api" = "static";

export interface ProductListResult {
  data: Product[];
  error?: string;
}

export const productService = {
  async list(): Promise<ProductListResult> {
    if (DATA_SOURCE === "static") {
      return { data: staticProducts };
    }
    const result = await productApi.getAll();
    return result.ok
      ? { data: mapFromBackend(result.data) }
      : { data: [], error: result.error.message };
  },

  async byId(id: number): Promise<ProductListResult> {
    if (DATA_SOURCE === "static") {
      const found = staticProducts.find((p) => p.id === id);
      return found ? { data: [found] } : { data: [], error: "Not found" };
    }
    const result = await productApi.getById(id);
    return result.ok
      ? { data: [mapFromBackend(result.data)] }
      : { data: [], error: result.error.message };
  },
};

/** Normalize backend wire format -> rich domain Product. */
function mapFromBackend(raw: any): Product {
  return {
    id: raw.id,
    sku: String(raw.id),
    name: raw.title,
    brand: "",
    category: raw.category,
    price: raw.price,
    originalPrice: raw.price,
    discount: 0,
    qty: 100,
    description: raw.description,
    gallery: { img1: raw.image, img2: raw.image, img3: raw.image, img4: raw.image, img5: raw.image },
    rating: { average: 0, count: 0 },
    tags: [],
    featured: false,
    isNew: false,
    warranty: "1 Year",
    createdAt: new Date().toISOString().slice(0, 10),
  };
}
```

---

## 7. Component Integration (before / after)

### Before (current `FecthFakeStore/Product.vue`)

```ts
const res = await axios.get<Product[]>("https://fakestoreapi.com/products");
products.value = res.data;
```

- Hard-coded URL inside component.
- Raw axios, no interceptors, no unified error handling.

### After (proposed)

```ts
// in <script setup>
import { productService } from "../../../services/productService";
import type { Product } from "../../../components/data/Product";

const products = ref<Product[]>([]);
const error = ref<string>();

const fetchProducts = async () => {
  const res = await productService.list();
  products.value = res.data;
  error.value = res.error;
};
```

Benefits:

- Component knows nothing about axios, URLs, or base address.
- Same view works with `DATA_SOURCE = "static" | "api"`.
- Errors unified via `Result`.

---

## 8. Configuration

### Environment variables (`.env`)
```
# .env.development
VITE_API_BASE_URL=https://fakestoreapi.com
# .env.production
VITE_API_BASE_URL=https://api.prod.example.com
```

### Vite proxy (dev-only, avoids CORS)
```ts
// vite.config.ts (illustrative)
server: {
  proxy: {
    "/api": {
      target: "https://fakestoreapi.com",
      changeOrigin: true,
      rewrite: (p) => p.replace(/^\/api/, ""),
    },
  },
}
```

---

## 9. Error Handling & Loading States

Recommended pattern per view:

```ts
const loading = ref(false);
const error = ref<string | undefined>();
const products = ref<Product[]>([]);

async function load() {
  loading.value = true;
  error.value = undefined;
  const res = await productService.list();
  products.value = res.data;
  error.value = res.error;
  loading.value = false;
}

onMounted(load);
```

Template guards:

- `<div v-if="loading">…`
- `<div v-else-if="error">… {{ error }} …` with a Retry button calling `load()`.
- `<div v-else>` content grid.

---

## 10. Testing Strategy

- **Unit (vitest):** test `productApi`/`studentApi` by mocking `httpClient`
  (e.g. `vi.mock("../http/client")`) and asserting the returned `Result`.
- **Unit:** test mapping functions (`mapFromBackend`) with fixtures.
- **Integration:** use `MSW` (Mock Service Worker) to intercept the same
  endpoints and validate components render lists/errors.
- **Static vs API:** run the suite twice by toggling `DATA_SOURCE`.

---

## 11. Conventions Summary

1. Every resource module lives under `src/api/resources/<name>Api.ts`.
2. Every method returns `Promise<Result<T>>` — never throw to the caller.
3. Components import **services**, not raw API modules (so data source is swappable).
4. Domain types live in `src/components/data/` and are re-exported from `src/api/types`.
5. No URL strings inside components; all in `client.ts` (`baseURL`) or resource paths.
6. All auth/error cross-cutting logic lives in axios interceptors.
7. Backend wire formats are normalized in the service layer, not in components.

---

## 12. Future Extensions

- **AbortController / cancellation** for unmount-cancelled requests.
- **Caching** (e.g. TanStack Query or a lightweight in-memory cache) keyed by URL.
- **Pagination helpers** when the backend supports `?limit&skip`.
- **Auto-retry** for idempotent GETs on transient network errors.
- **Zod validation** of backend responses before mapping to domain types.
