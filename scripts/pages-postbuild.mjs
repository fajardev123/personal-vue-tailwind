// Menambahkan SPA fallback khusus Cloudflare Pages.
//
// Kenapa tidak ditaruh di public/ sebagai file statis: `_redirects` di public/
// ikut tersalin ke dist/ dan ikut terunggah saat deploy ke Workers. Workers
// static assets menolak rewrite status 200 ("Infinite loop detected in this
// rule") sehingga SELURUH deploy gagal. Di Workers, fallback ditangani oleh
// `not_found_handling = "single-page-application"` di wrangler.jsonc.

import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outFile = resolve(process.cwd(), 'dist/_redirects')

writeFileSync(
  outFile,
  [
    '# SPA fallback (Cloudflare Pages): semua path tak dikenal -> index.html 200',
    '# vue-router memakai createWebHistory, jadi refresh di /about tidak boleh 404.',
    '/*  /index.html  200',
    '',
  ].join('\n'),
)

console.log(`[pages-postbuild] wrote ${outFile}`)
