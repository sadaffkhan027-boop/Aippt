import React from 'react'

const main = () => {
  return (
    <div>{/* Hero */}
<div className="relative overflow-hidden before:absolute before:top-0 before:start-1/2 before:bg-[url('https://preline.co/assets/svg/examples/polygon-bg-element.svg')] dark:before:bg-[url('https://preline.co/assets/svg/examples-dark/polygon-bg-element.svg')] before:bg-no-repeat before:bg-top before:bg-cover before:size-full before:-z-1 before:transform before:-translate-x-1/2">
  <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
    {/* Announcement Banner */}
    <div className="flex justify-center">
      <a className="inline-flex items-center gap-x-2 bg-layer border border-layer-line text-sm text-layer-foreground p-1 ps-3 rounded-full transition hover:border-layer-line focus:outline-hidden focus:border-layer-line" href="#">
        PRO release - Join to waitlist
        <span className="py-1.5 px-2.5 inline-flex justify-center items-center gap-x-2 rounded-full bg-surface-1 font-semibold text-sm text-surface-foreground">
          <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </span>
      </a>
    </div>
    {/* End Announcement Banner */}

    {/* Title */}
    <div className="mt-5 max-w-2xl text-center mx-auto">
      <h1 className="block font-bold text-foreground text-4xl md:text-5xl lg:text-6xl">
        Let's Build
        <span className="bg-clip-text bg-linear-to-tl from-primary to-violet-600 text-transparent">Together</span>
      </h1>
    </div>
    {/* End Title */}

    <div className="mt-5 max-w-3xl text-center mx-auto">
      <p className="text-lg text-muted-foreground-2">Preline UI is an open-source set of prebuilt UI components, ready-to-use examples and Figma design system based on the utility-first Tailwind CSS framework.</p>
    </div>

    {/* Buttons */}
    <div className="mt-8 gap-3 flex justify-center">
      <a className="inline-flex justify-center items-center gap-x-3 text-center bg-linear-to-tl from-primary to-violet-600 hover:from-violet-600 hover:to-primary border border-transparent text-primary-foreground text-sm font-medium rounded-md focus:outline-hidden focus:from-violet-600 focus:to-primary py-3 px-4" href="#">
        Get started
        <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </a>
      <button type="button" className="relative group p-2 ps-3 inline-flex items-center gap-x-2 text-sm font-mono rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover focus:outline-hidden focus:bg-layer-focus disabled:opacity-50 disabled:pointer-events-none">
        $ npm i preline
        <span className="flex justify-center items-center bg-surface-1 rounded-md size-7">
          <svg className="shrink-0 size-4 group-hover:rotate-6 transition" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>
        </span>
      </button>
    </div>
    {/* End Buttons */}

    <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-1.5 sm:gap-3">
      <div className="flex flex-wrap gap-1 sm:gap-3">
        <span className="text-sm text-muted-foreground-2">Package Manager:</span>
        <span className="text-sm font-bold text-foreground">npm</span>
      </div>
      <svg className="hidden sm:block size-5 text-muted-foreground" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 13L10 3" stroke="currentColor" strokeLinecap="round"/>
      </svg>
      <a className="inline-flex items-center gap-x-1 text-sm text-primary decoration-2 hover:underline focus:outline-hidden focus:underline font-medium" href="#">
        Installation Guide
        <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </a>
    </div>
  </div>
</div>
{/* End Hero */}

{/* Icon Blocks */}
<div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 items-center gap-6">
    {/* Card */}
    <a className="group flex gap-y-6 size-full hover:bg-muted-hover focus:outline-hidden focus:bg-muted-focus rounded-lg p-5" href="#">
      <svg className="shrink-0 size-8 text-foreground mt-0.5 me-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>

      <div>
        <div>
          <h3 className="block font-bold text-foreground">Build your portfolio</h3>
          <p className="text-muted-foreground-2">The simplest way to keep your portfolio always up-to-date.</p>
        </div>

        <p className="mt-3 inline-flex items-center gap-x-1 text-sm font-semibold text-foreground">
          Learn more
          <svg className="shrink-0 size-4 transition ease-in-out group-hover:translate-x-1 group-focus:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </p>
      </div>
    </a>
    {/* End Card */}

    {/* Card */}
    <a className="group flex gap-y-6 size-full hover:bg-muted-hover focus:outline-hidden focus:bg-muted-focus rounded-lg p-5" href="#">
      <svg className="shrink-0 size-8 text-foreground mt-0.5 me-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/></svg>

      <div>
        <div>
          <h3 className="block font-bold text-foreground">Get freelance work</h3>
          <p className="text-muted-foreground-2">New design projects delivered to your inbox each morning.</p>
        </div>

        <p className="mt-3 inline-flex items-center gap-x-1 text-sm font-semibold text-foreground">
          Learn more
          <svg className="shrink-0 size-4 transition ease-in-out group-hover:translate-x-1 group-focus:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </p>
      </div>
    </a>
    {/* End Card */}

    {/* Card */}
    <a className="group flex gap-y-6 size-full hover:bg-muted-hover focus:outline-hidden focus:bg-muted-focus rounded-lg p-5" href="#">
      <svg className="shrink-0 size-8 text-foreground mt-0.5 me-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>

      <div>
        <div>
          <h3 className="block font-bold text-foreground">Sell your goods</h3>
          <p className="text-muted-foreground-2">Get your goods in front of millions of potential customers with ease.</p>
        </div>

        <p className="mt-3 inline-flex items-center gap-x-1 text-sm font-semibold text-foreground">
          Learn more
          <svg className="shrink-0 size-4 transition ease-in-out group-hover:translate-x-1 group-focus:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </p>
      </div>
    </a>
    {/* End Card */}
  </div>
</div>
{/* End Icon Blocks */}

{/* Pricing */}
<div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
  {/* Title */}
  <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
    <h2 className="text-2xl font-bold md:text-4xl md:leading-tight text-foreground">Pricing</h2>
    <p className="mt-1 text-muted-foreground-2">Whatever your status, our offers evolve according to your needs.</p>
  </div>
  {/* End Title */}

  {/* Switch */}
  <div className="flex justify-center items-center gap-x-3">
    <label htmlFor="pricing-switch" className="text-sm text-foreground">Monthly</label>
    <label htmlFor="pricing-switch" className="relative inline-block w-11 h-6 cursor-pointer">
      <input type="checkbox" id="pricing-switch" className="peer sr-only" checked />
      <span className="absolute inset-0 bg-surface-1 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-primary-checked peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
      <span className="absolute top-1/2 start-0.5 -translate-y-1/2 size-5 bg-switch rounded-full shadow-sm transition-transform duration-200 ease-in-out peer-checked:translate-x-full"></span>
    </label>
    <label htmlFor="pricing-switch" className="relative text-sm text-foreground">
      Annually
      <span className="absolute -top-10 start-auto -end-28">
        <span className="flex items-center">
          <svg className="w-14 h-8 -me-6" width="45" height="25" viewBox="0 0 45 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M43.2951 3.47877C43.8357 3.59191 44.3656 3.24541 44.4788 2.70484C44.5919 2.16427 44.2454 1.63433 43.7049 1.52119L43.2951 3.47877ZM4.63031 24.4936C4.90293 24.9739 5.51329 25.1423 5.99361 24.8697L13.8208 20.4272C14.3011 20.1546 14.4695 19.5443 14.1969 19.0639C13.9242 18.5836 13.3139 18.4152 12.8336 18.6879L5.87608 22.6367L1.92723 15.6792C1.65462 15.1989 1.04426 15.0305 0.563943 15.3031C0.0836291 15.5757 -0.0847477 16.1861 0.187863 16.6664L4.63031 24.4936ZM43.7049 1.52119C32.7389 -0.77401 23.9595 0.99522 17.3905 5.28788C10.8356 9.57127 6.58742 16.2977 4.53601 23.7341L6.46399 24.2659C8.41258 17.2023 12.4144 10.9287 18.4845 6.96211C24.5405 3.00476 32.7611 1.27399 43.2951 3.47877L43.7049 1.52119Z" fill="currentColor" className="fill-muted-foreground/70"/>
          </svg>
          <span className="mt-3 inline-block whitespace-nowrap text-[11px] leading-5 font-semibold uppercase bg-primary text-primary-foreground rounded-full py-1 px-2.5">Save up to 10%</span>
        </span>
      </span>
    </label>
  </div>
  {/* End Switch */}

  {/* Grid */}
  <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:items-center">
    {/* Card */}
    <div className="flex flex-col bg-card border border-card-line text-center rounded-xl p-8">
      <h4 className="font-medium text-lg text-foreground">Free</h4>
      <span className="mt-7 font-bold text-5xl text-foreground">Free</span>
      <p className="mt-2 text-sm text-muted-foreground-1">Forever free</p>

      <ul className="mt-7 space-y-2.5 text-sm">
        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            1 user
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Plan features
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Product support
          </span>
        </li>
      </ul>

      <a className="mt-5 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-layer-focus" href="#">
        Sign up
      </a>
    </div>
    {/* End Card */}

    {/* Card */}
    <div className="flex flex-col bg-card border-2 border-primary text-center shadow-xl rounded-xl p-8">
      <p className="mb-3"><span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs uppercase font-semibold bg-primary-100 text-primary-800 dark:bg-primary-500/20 dark:text-primary-200">Most popular</span></p>
      <h4 className="font-medium text-lg text-foreground">Startup</h4>
      <span className="mt-5 font-bold text-5xl text-foreground">
        <span className="font-bold text-2xl -me-2">$</span>
        39
      </span>
      <p className="mt-2 text-sm text-muted-foreground-1">All the basics for starting a new business</p>

      <ul className="mt-7 space-y-2.5 text-sm">
        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            2 users
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Plan features
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Product support
          </span>
        </li>
      </ul>

      <a className="mt-5 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:outline-hidden focus:bg-primary-focus disabled:opacity-50 disabled:pointer-events-none" href="#">
        Sign up
      </a>
    </div>
    {/* End Card */}

    {/* Card */}
    <div className="flex flex-col bg-card border border-card-line text-center rounded-xl p-8">
      <h4 className="font-medium text-lg text-foreground">Team</h4>
      <span className="mt-5 font-bold text-5xl text-foreground">
        <span className="font-bold text-2xl -me-2">$</span>
        89
      </span>
      <p className="mt-2 text-sm text-muted-foreground-1">Everything you need for a growing business</p>

      <ul className="mt-7 space-y-2.5 text-sm">
        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            5 users
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Plan features
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Product support
          </span>
        </li>
      </ul>

      <a className="mt-5 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-layer-focus" href="#">
        Sign up
      </a>
    </div>
    {/* End Card */}

    {/* Card */}
    <div className="flex flex-col bg-card border border-card-line text-center rounded-xl p-8">
      <h4 className="font-medium text-lg text-foreground">Enterprise</h4>
      <span className="mt-5 font-bold text-5xl text-foreground">
        <span className="font-bold text-2xl -me-2">$</span>
        149
      </span>
      <p className="mt-2 text-sm text-muted-foreground-1">Advanced features for scaling your business</p>

      <ul className="mt-7 space-y-2.5 text-sm">
        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            10 users
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Plan features
          </span>
        </li>

        <li className="flex gap-x-2">
          <svg className="shrink-0 mt-0.5 size-4 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          <span className="text-foreground">
            Product support
          </span>
        </li>
      </ul>

      <a className="mt-5 py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-layer-hover disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-layer-focus" href="#">
        Sign up
      </a>
    </div>
    {/* End Card */}
  </div>
  {/* End Grid */}

  {/* Comparison table */}
  <div className="mt-20 lg:mt-32">
    <div className="lg:text-center mb-10 lg:mb-20">
      <h3 className="text-2xl font-semibold text-foreground">Compare plans</h3>
    </div>

    {/* xs to lg */}
    <div className="space-y-24 lg:hidden">
      <section>
        <div className="px-4 mb-4">
          <h2 className="text-lg leading-6 font-medium text-foreground">Free</h2>
        </div>
        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Financial data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Open/High/Low/Close</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Price-volume difference indicator</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            On-chain data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Network growth</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Average token age consumed</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Exchange flow</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total ERC20 exchange funds flow</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Transaction volume</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total circulation (beta)</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Velocity of tokens (beta)</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">ETH gas used</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Social data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Dev activity</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Topic search</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Relative social dominance</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total social volume</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <div className="px-4 mb-4">
          <h2 className="text-lg leading-6 font-medium text-foreground">Startup</h2>
        </div>
        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Financial data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Open/High/Low/Close</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Price-volume difference indicator</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            On-chain data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Network growth</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Average token age consumed</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Exchange flow</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total ERC20 exchange funds flow</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Transaction volume</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total circulation (beta)</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Velocity of tokens (beta)</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">ETH gas used</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Social data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Dev activity</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Topic search</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Relative social dominance</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total social volume</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <div className="px-4 mb-4">
          <h2 className="text-lg leading-6 font-medium text-foreground">Team</h2>
        </div>
        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Financial data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Open/High/Low/Close</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Price-volume difference indicator</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            On-chain data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Network growth</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Average token age consumed</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Exchange flow</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total ERC20 exchange funds flow</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Transaction volume</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total circulation (beta)</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Velocity of tokens (beta)</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">ETH gas used</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Social data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Dev activity</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Topic search</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Relative social dominance</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total social volume</th>
              <td className="py-5 pe-4">
                {/* Minus */}
                <svg className="shrink-0 ms-auto size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                {/* Minus */}
                <span className="sr-only">No</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <div className="px-4 mb-4">
          <h2 className="text-lg leading-6 font-medium text-foreground">Enterprise</h2>
        </div>
        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Financial data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Open/High/Low/Close</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Price-volume difference indicator</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            On-chain data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Network growth</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Average token age consumed</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Exchange flow</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total ERC20 exchange funds flow</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Transaction volume</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total circulation (beta)</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Velocity of tokens (beta)</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">ETH gas used</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full">
          <caption className="bg-muted border-t border-line-2 py-3 px-4 text-sm font-bold text-foreground text-start">
            Social data
          </caption>
          <thead>
            <tr>
              <th className="sr-only" scope="col">Feature</th>
              <th className="sr-only" scope="col">Included</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-line">
            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Dev activity</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Topic search</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Relative social dominance</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>

            <tr className="border-t border-table-line">
              <th className="py-5 px-4 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total social volume</th>
              <td className="py-5 pe-4">
                {/* Check */}
                <svg className="shrink-0 ms-auto size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {/* End Solid Check */}
                <span className="sr-only">Yes</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
    {/* End xs to lg */}

    {/* lg+ */}
    <div className="hidden lg:block">
      <table className="w-full h-px">
        <caption className="sr-only">
          Pricing plan comparison
        </caption>
        <thead className="sticky top-0 inset-x-0 bg-layer">
          <tr>
            <th className="py-4 ps-6 pe-6 text-sm font-medium text-foreground text-start" scope="col">
              <span className="sr-only">Feature by</span>
              <span className="text-foreground">Plans</span>
            </th>

            <th className="w-1/4 py-4 px-6 text-lg leading-6 font-medium text-foreground text-center" scope="col">Free</th>
            <th className="w-1/4 py-4 px-6 text-lg leading-6 font-medium text-foreground text-center" scope="col">Startup</th>
            <th className="w-1/4 py-4 px-6 text-lg leading-6 font-medium text-foreground text-center" scope="col">Team</th>
            <th className="w-1/4 py-4 px-6 text-lg leading-6 font-medium text-foreground text-center" scope="col">Enterprise</th>
          </tr>
        </thead>
        <tbody className="border-t border-table-line divide-y divide-table-line">
          <tr>
            <th className="py-3 ps-6 bg-muted font-bold text-foreground text-start" colspan="5" scope="colgroup">Financial data</th>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Open/High/Low/Close</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Price-volume difference indicator</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-3 ps-6 bg-muted font-bold text-foreground text-start" colspan="5" scope="colgroup">On-chain data</th>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Network growth</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Average token age consumed</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Exchange flow</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total ERC20 exchange funds flow</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Transaction volume</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Total circulation (beta)</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Velocity of tokens (beta)</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">ETH gas used</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Not included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-3 ps-6 bg-muted font-bold text-foreground text-start" colspan="5" scope="colgroup">Social data</th>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Dev activity</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Topic search</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Relative social dominance</th>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* Minus */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* Minus */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Minus */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* Minus */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>

          <tr>
            <th className="py-5 ps-6 pe-6 text-sm font-normal text-muted-foreground-2 text-start whitespace-nowrap" scope="row">Relative social dominance</th>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Free</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Startup</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Team</span>
            </td>

            <td className="py-5 px-6">
              {/* Check */}
              <svg className="mx-auto shrink-0 size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {/* End Solid Check */}
              <span className="sr-only">Included in Enterprise</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    {/* End lg+ */}
  </div>
  {/* End Comparison table */}
</div>
{/* End Pricing */}

</div>
  )
}

export default main