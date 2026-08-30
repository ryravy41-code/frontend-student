<template>
    <div>
        <!-- Header -->
        <section class="bg-slate-900 text-white">
            <div class="max-w-6xl mx-auto px-4 py-14 text-center">
                <h1 class="text-4xl md:text-5xl font-bold mb-3">Contact Us</h1>
                <p class="text-slate-300">We'd love to hear from you.</p>
            </div>
        </section>

        <!-- Info Cards -->
        <section class="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div class="bg-white rounded-xl shadow p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">📍</div>
                <h3 class="font-bold text-lg mb-1">Visit Us</h3>
                <p class="text-slate-500 text-sm">123 Tech Street, Phnom Penh, Cambodia</p>
            </div>
            <div class="bg-white rounded-xl shadow p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">📞</div>
                <h3 class="font-bold text-lg mb-1">Call Us</h3>
                <p class="text-slate-500 text-sm">+855 12 345 678</p>
            </div>
            <div class="bg-white rounded-xl shadow p-6 text-center border border-slate-100">
                <div class="text-4xl mb-3">✉️</div>
                <h3 class="font-bold text-lg mb-1">Email Us</h3>
                <p class="text-slate-500 text-sm">support@techshop.com</p>
            </div>
        </section>

        <!-- Form -->
        <section class="max-w-2xl mx-auto px-4 pb-20">
            <form @submit.prevent="sendMessage"
                class="bg-white rounded-xl shadow-md p-8 border border-slate-100 space-y-5">
                <h2 class="text-2xl font-bold">Send a Message</h2>

                <div v-if="sent" class="bg-green-100 text-green-700 px-4 py-3 rounded-lg text-sm font-medium">
                    ✅ Thank you! Your message has been sent.
                </div>

                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1" for="name">Name</label>
                    <input id="name" v-model.trim="form.name" type="text" required
                        class="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500" />
                </div>

                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1" for="email">Email</label>
                    <input id="email" v-model.trim="form.email" type="email" required
                        class="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500" />
                </div>

                <div>
                    <label class="block text-sm font-medium text-slate-700 mb-1" for="message">Message</label>
                    <textarea id="message" v-model.trim="form.message" rows="5" required
                        class="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500"></textarea>
                </div>

                <button type="submit"
                    class="w-full bg-slate-900 hover:bg-amber-500 hover:text-slate-900 text-white font-semibold py-3 rounded-lg transition">
                    Send Message
                </button>
            </form>
        </section>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

const form = reactive({
    name: '',
    email: '',
    message: '',
});

const sent = ref(false);

function sendMessage() {
    console.log('Message sent:', form);
    sent.value = true;
    form.name = '';
    form.email = '';
    form.message = '';
    setTimeout(() => (sent.value = false), 4000);
}
</script>

<style lang="scss" scoped>

</style>
