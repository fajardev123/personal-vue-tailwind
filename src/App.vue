<script setup lang="ts">
import { ref } from 'vue'

const menus = [
  {
    label: 'About',
    url: '#about',
  },
  {
    label: 'Services',
    url: '#services',
  },
  {
    label: 'Projects',
    url: '#projects',
  },
  {
    label: 'Contact',
    url: '#footer',
  },
]

const companies = [
  {
    label: 'Teams Of Services',
    url: '#',
  },
  {
    label: 'Privacy Policy',
    url: '#',
  },
  {
    label: 'Blog',
    url: '#',
  },
  {
    label: 'Cookies Setting',
    url: '#',
  },
]

const hamburgerRef = ref<HTMLElement>()
const menuRef = ref<HTMLElement>()

const handleHamburger = () => {
  hamburgerRef.value?.classList.toggle('is-active')
  menuRef.value?.classList.toggle('h-screen')
  menuRef.value?.classList.toggle('h-0')
}

const handleToTop = () => {
  window.scrollTo(0, 0)
}
</script>

<template>
  <!-- Navbar -->
  <nav class="fixed top-0 z-10 w-full h-24 px-4 py-3 backdrop-blur-sm">
    <div class="container mx-auto">
      <div class="flex items-center justify-between">
        <RouterLink to="/" class="flex items-center logo gap-x-2" @click.prevent="handleToTop">
          <img src="@/assets/Logo.png" alt="Logo" class="w-12 md:w-16" />
          <h1 class="text-xl font-bold md:text-2xl">Ngoding.</h1>
        </RouterLink>
        <ul
          ref="menuRef"
          class="absolute top-0 left-0 z-10 flex flex-col items-center justify-center w-full h-0 overflow-y-hidden font-bold duration-300 bg-teal-600 md:h-auto gap-x-7 md:bg-transparent md:scale-100 md:w-auto md:flex-row md:static"
        >
          <li v-for="(menu, index) in menus" class="w-full text-center" :key="index">
            <a
              :href="menu.url"
              class="block w-full py-4 text-2xl duration-150 md:text-xl hover:text-gray-50 md:py-0 md:hover:text-teal-600"
              @click="handleHamburger"
            >
              {{ menu.label }}
            </a>
          </li>
          <div class="hidden text-gray-900/50 md:block">|</div>
          <i
            class="hidden text-2xl cursor-pointer fa-brands fa-github md:block hover:text-teal-600"
          ></i>
          <button
            type="button"
            class="absolute text-4xl text-gray-900 delay-150 md:hidden top-7 right-7 hover:text-gray-50"
            @click.prevent="handleHamburger"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </ul>
        <div class="block md:hidden">
          <button
            ref="hamburgerRef"
            class="hamburger hamburger--elastic"
            type="button"
            @click.prevent="handleHamburger"
          >
            <span class="hamburger-box">
              <span class="bg-teal-600 hamburger-inner before:bg-teal-600 after:bg-teal-600"></span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </nav>
  <!-- End Navbar -->

  <!-- Header -->
  <section id="home" class="flex items-center min-h-screen mt-24">
    <div class="container px-4 mx-auto">
      <div class="flex flex-col items-center gap-10 lg:flex-row">
        <div class="order-2 text-center lg:w-1/2 lg:order-1 lg:text-left">
          <h1
            class="mb-4 text-2xl font-extrabold leading-normal text-gray-900 md:text-4xl sm:text-3xl animate__animated animate__fadeInUp animate_delay-1s"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Kopi, Berharap Menciptakan Sebuah Karya Yang Cemerlang Saat Di Minum.
          </h1>
          <p
            class="mb-4 text-xs leading-loose text-gray-600 md:text-base sm:text-sm animate__animated animate__fadeInUp animate_delay-1s"
          >
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora, alias. Iste commodi
            suscipit dolores officia corrupti doloribus consequatur, facilis illum eius laborum
            voluptatum aliquam alias ut sint quaerat harum sunt.
          </p>
          <button
            class="w-48 h-12 font-bold text-white duration-150 bg-teal-600 rounded hover:bg-teal-700 animate__animated animate__fadeInUp animate_delay-1s"
          >
            About Me <i class="ml-2 fa-solid fa-question"></i>
          </button>
        </div>
        <div class="order-1 lg:w-1/2 lg:order-2">
          <img
            src="@/assets/image/hero.svg"
            alt="Image Hero"
            class="xl:w-[500px] ml-auto block lg:w-[400px] md:w-[300px] sm:w-[250px] w-[200px] animate__animated animate__fadeInUp animate_delay-1s"
          />
        </div>
      </div>
    </div>
  </section>
  <!-- End Header -->

  <!-- About -->
  <section id="about" class="flex min-h-screen">
    <div class="container px-4 mx-auto">
      <div>
        <div class="text-center">
          <h1 class="mb-8 text-4xl font-extrabold" data-aos="fade-up" data-aos-duration="1000">
            About
          </h1>
          <p
            class="w-full mx-auto lg:w-3/4 md:text-base text xs"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos et distinctio veniam vitae
            cupiditate ad amet consequatur, libero doloremque dolore! Tenetur minima velit,
            praesentium alias ipsam aliquam ab maiores deserunt!
          </p>
        </div>
        <div class="pt-16" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
          <img src="@/assets/image/about1.svg" alt="About" class="md:w-[600px] w-[400px] mx-auto" />
        </div>
      </div>
    </div>
  </section>
  <!-- End About -->

  <!-- Services -->
  <section id="services" class="flex min-h-screen">
    <div class="container px-4 mx-auto">
      <div>
        <div class="text-center">
          <h1 class="mb-6 text-4xl font-extrabold" data-aos="fade-up" data-aos-duration="1000">
            Services
          </h1>
          <p
            class="w-full mx-auto text-xs md:w-3/4 md:text-base sm:text-sm"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur aperiam iusto nostrum
            suscipit ipsum modi repudiandae veritatis, harum eveniet eum fugit minima dolore.
            Sapiente nobis animi dolore culpa nostrum quod.
          </p>
        </div>
        <div class="grid items-center grid-cols-1 gap-16 pt-16 md:grid-cols-2">
          <img
            src="@/assets/image/services.svg"
            alt="Services"
            class="w-[450px] md:justify-self-end justify-self-center"
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-delay="400"
          />
          <div
            class="justify-self-center md:justify-self-start"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            <p class="flex gap-4 mb-6 text-xl font-bold icon-btn">
              <i class="text-4xl text-teal-600 fa-solid fa-circle-check"></i>
              Lorem ipsum dolor sit.
            </p>
            <p class="flex gap-4 mb-6 text-xl font-bold icon-btn">
              <i class="text-4xl text-teal-600 fa-solid fa-circle-check"></i>
              Lorem ipsum dolor sit amet.
            </p>
            <p class="flex gap-4 mb-6 text-xl font-bold icon-btn">
              <i class="text-4xl text-teal-600 fa-solid fa-circle-check"></i>
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <p class="flex gap-4 mb-6 text-xl font-bold icon-btn">
              <i class="text-4xl text-teal-600 fa-solid fa-circle-check"></i>
              Lorem ipsum dolor sit.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- End Services -->

  <section id="projects" class="flex min-h-screen">
    <div class="container px-4 mx-auto">
      <div>
        <div class="text-center">
          <h1 class="mb-8 text-4xl font-extrabold" data-aos="fade-up" data-aos-duration="1000">
            Projects
          </h1>
          <p
            class="w-full mx-auto lg:w-3/4 md:text-base text xs"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, non.
          </p>
        </div>
        <div class="flex flex-col items-center justify-center gap-6 pt-16">
          <div class="flex flex-wrap items-center justify-center gap-3">
            <div
              class="p-16 text-center bg-teal-400 rounded"
              data-aos="fade-down"
              data-aos-duration="1000"
              data-aos-delay="400"
            >
              <h1 class="text-2xl font-bold text-gray-900">10000+</h1>
              <p>Orang Bergabung</p>
            </div>
            <div
              class="p-16 text-center bg-teal-500 rounded"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <h1 class="text-2xl font-bold text-gray-900">200+</h1>
              <p>Perusahaan Bekerjasama</p>
            </div>
            <div
              class="p-16 text-center bg-teal-400 rounded"
              data-aos="fade-down"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <h1 class="text-2xl font-bold text-gray-900">1500+</h1>
              <p>Project Terselesaikan</p>
            </div>
          </div>
          <div
            class="flex flex-wrap items-center justify-center gap-3"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            <img src="@/assets/image/services1.jpg" alt="Services 1" class="w-[300px] h-[250px]" />
            <img src="@/assets/image/services2.jpg" alt="Services 2" class="w-[300px] h-[250px]" />
            <img src="@/assets/image/services3.jpg" alt="Services 3" class="w-[300px] h-[250px]" />
            <img src="@/assets/image/services4.jpg" alt="Services 4" class="w-[300px] h-[250px]" />
            <img src="@/assets/image/services5.jpg" alt="Services 5" class="w-[300px] h-[250px]" />
            <img src="@/assets/image/services6.jpg" alt="Services 6" class="w-[300px] h-[250px]" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <section id="footer" class="mt-16 bg-gray-900">
    <div class="container px-4 py-8 mx-auto">
      <div class="flex flex-col justify-around gap-6 lg:flex-row">
        <div class="lg:w-[500px] w-full">
          <div class="flex items-center gap-2">
            <img src="@/assets/Logo.png" alt="Logo" class="w-16" />
            <span class="text-xl font-bold text-gray-50">Ngoding.</span>
          </div>
          <div>
            <p class="text-sm leading-loose text-gray-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore veritatis
              perferendis, est dolores doloremque aliquid dicta cum consequatur sequi aspernatur.
            </p>
          </div>
        </div>
        <ul class="flex flex-col gap-2 lg:w-[100px] w-full">
          <li class="font-bold text-gray-50">Menu</li>
          <li
            v-for="(menu, index) in menus"
            :key="index"
            class="duration-150 text-gray-50/50 hover:text-gray-50/100"
          >
            <a :href="menu.url">{{ menu.label }}</a>
          </li>
        </ul>
        <ul class="flex flex-col gap-2 lg:w-[200px] w-full">
          <li class="font-bold text-gray-50">Company</li>
          <li
            v-for="(comp, index) in companies"
            :key="index"
            class="duration-150 text-gray-50/50 hover:text-gray-50/100"
          >
            <a :href="comp.url">{{ comp.label }}</a>
          </li>
        </ul>
      </div>
    </div>
  </section>
  <!-- End Footer -->
</template>

<style scoped>
#home img {
  animation-duration: 0.8s;
}

#home h1 {
  line-height: 1.5;
  animation-duration: 1.1s;
}

#home p {
  line-height: 2;
  animation-duration: 1.2s;
}

#home button {
  animation-duration: 1.4s;
}
</style>
