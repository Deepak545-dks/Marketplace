import { ServiceItem, Merchant, Booking, ReviewItem } from '../types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Premium Deep Cleaning',
    category: 'Home Services',
    price: 120,
    priceType: 'fixed',
    currency: '$',
    rating: 4.9,
    reviewsCount: 128,
    description: 'Comprehensive deep cleaning for your entire home. Includes appliance detailing, baseboards, and interior windows.',
    duration: '3-5 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApi0ip4P_gycvgzXChT44mEUtHoH24ycnWAxBNqpv_DdHVX6vaHV2Z0Xe51toMRwAntT2wbycAhRqG3M3pj2lOBEn73WOtiXrCRhGZkGw0FwI-9yBIJ6MCcbW1n7rCxARSdo8-eH6e1aU616tNasA8Ndf927_B5bDiYPlF_tj8khg46_coju8qfXIu-7lbuJntrw9lwcoohJXpGl2KWdscU3gH-vtXJ8SOm-B8vVY6gm2qDTujbSS9',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuASxFrpZGXfvTeECsixuE7SF3xLh20sYWhtA7B1lQFVST6aLsMOy_F_SmDfGxwbTGvMwfchdxHOD40LyMDi3Vfx3JULZVmsyVoEHJ0lBEZZWYjMkLX0Una4VVR_liIiCvDYqx12_FR9Y_8kO7R5tcd8byRqyS0UjGHwuY6IOKHpg8wyooJCnLrfSncGmoPpvt8kAlmmQZTXWCnUj2i2pyWA7Raer47I2zOoQxtPVGNmrff82KPgWV48',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA7q6mPmg_SxSSUApboil_1iMKhVWqrCBG50m6tN6-yOIfpDYNhIZNZkmhnr-ijPuUXcRbk2L9nvVyeFcWIvWRMcuO97nWGKu3aj6pmcmKhQDEngsAYDfHqhXKHEDPdkAGG2C8goFE00q4kZx5HC8ceMuUHbe7icO3xuzwTxFuzrCJQQyb-bNoQxqod4gIhi1aTYzYFrc0M9nfyjq_nnX_AAIdpG5aYq7oG4mmLO3VWPC2xAgiOZ4ww',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDYgxxJaV305A6AtL6UE1mLYWjs4dz9LCk2cy43TiavEt7n3aDinr12nxjJ0q8PK3BwefMgzhV5FhpzNT_jR6a3jSBKajfrQAClcXjpwQyCD4bb5zBG5PqcxkXjjcx-xCJFbXZJJT0q4M5qnbiE6KmPKXtZalbkUSSH1L0DCaPrgH4kDv1y44GthJ3U5RxII8fl8IOPFxjb1qR5JuZAX59WmnTUVeq-2F4ylMJfPDKfdAf2m6kLkWnT'
    ],
    merchantId: 'merch-sparkleco',
    merchantName: 'SparkleCo',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFeBoHL1JbekPZG0lQ_f6ZoBxGhLelTwY362v0AvH6l93egtlZ1B0UKHsjDVNkFKlyv-YIsn3iYl1oXKNSUvMQEjBp-c3ka6mZVnEywEDKf1aHL63PeQv6C8VJPOGI6pAMx9CtwgUL_-RJ_xfQZ4ADkHLL7RPMFZ7wL7dK_2hzB77kHad2mzvRruEmLExhqvj9dYEkXGs6AZ0x6m-TWMvNolSsfRvQZgesgwjhepYxag3d3pqDMfE',
    isVerified: true,
    availabilityText: 'Available Today',
    location: 'Seattle, WA',
    features: [
      'Kitchen Deep Clean & Degreasing',
      'Bathroom Sanitization & Tile Descaling',
      'Dusting, Baseboards & Ceiling Fans',
      'Intensive Hard Floor Mopping & Scrubbing'
    ]
  },
  {
    id: 'srv-2',
    title: 'Emergency Plumbing Fix',
    category: 'Home Services',
    price: 85,
    priceType: 'hourly',
    currency: '$',
    rating: 4.7,
    reviewsCount: 85,
    description: 'Fast response for leaks, clogs, and fixture repairs. Licensed and insured professionals ready to help.',
    duration: '1-3 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvyG-BRIgIfD_aTG9U18vvFUyMBIS4ZPGUZyDXsa4h0WS99rOt8zn4PLtDPgnSjDVFlStRaHKKFA-APvQWhuJd5Su77_tYopQNY_EaB7QdjsDOkuc9bMwfywr-JBgf8FlVsYxFxNosWuK_RyO1m7iR6w2HOgSNZkfSqh6Y1f98cbsP7wa4SjnHEjtTVYC5XuLY2K0VTgtKoLEpjLIr0vLhvaa7Zx4W00TXgnSz24tl0LsDMtr0fcpA',
    merchantId: 'merch-flowmasters',
    merchantName: 'FlowMasters',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh-8Kdp0V6KAtiIw-Z_O3Cu9iywAo36dfl2HiR_YarnFI2TqMApx-xqqEgtixZFJ0o4awE6138Wnw_qctCHymH_60BuJWeJb_wcwgLFLv4kwgPox9jgi8R05hyTEB2HzCOQ3nD-bK_nqjGcCocj5mvXicqqk8MeY0Cjj_KRs4zaqT7tDFHKqCcCNWv3iVE69Hoz4zZW-U-lTm8UcaP9ocKXmLnFV5kEfQgDInYfjhpaKvIfFAAnqKv',
    isVerified: true,
    availabilityText: 'Available Tomorrow',
    location: 'Seattle, WA',
    features: [
      'Rapid Leak Detection & Pipe Repair',
      'Drain Snaking & Hydro Jetting',
      'Faucet, Sink & Toilet Fixture Installs',
      'Water Heater Diagnostics & Fixes'
    ]
  },
  {
    id: 'srv-3',
    title: 'Deep Home Cleaning (Aura Signature)',
    category: 'Home Services',
    price: 150,
    priceType: 'starting',
    currency: '$',
    rating: 4.9,
    reviewsCount: 1248,
    description: 'Comprehensive top-to-bottom cleaning including inside cabinets, appliances, and deep scrubbing of all surfaces.',
    duration: '4-6 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5dxezfMR4WUHriacHlCAuhJzJc7P0cDnkEzeaKyXboNsGP8TfhNtESsMZ3E7CtvJx2dTQQ6MF4e30lPgudLyz0qVZXdUCjze6aHoI3oZWJ8n6qIWzeKGsyg2SiFs2SIyelxMQmXIkobkBs7bcuyhmoZxIrIIByl4XPZg04qYA06Fsl6BAgFn-8av0Pn1U3VEFv3_Ojwt6pfWbaMIZVIJxpUZo3YZQvipGKFLvKwRpFxZe6IJwZbnc',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHq7uEx2R76sBrSB54MmWo0OR7TdQGI2ChOepEWll-f8OfGbQ7x2r8OohMW3vXaO170nutm7qmH0kmfqyYivWCCOvQZ9hvsrmtVgMterPUT511h1bsU0qwVbJ5k0oo4s5JycvWluFntuWYlo6s2aKIEyHF7FiE_DmcY7PM5wsDz5lWDCz_WO-MAJr-lrL4Fb-8JjfoINRAKubEGiIyVluXRM9Hb0tb32UNj34rn6w9xajD7_WZ1laP',
    isVerified: true,
    availabilityText: 'Available Today',
    location: 'Seattle, WA',
    features: [
      'Interior Oven & Fridge Detailing',
      'All Grout Lines Steam Treated',
      'Eco-friendly Anti-Microbial Sanitization',
      'Baseboard & Window Frame Polishing'
    ]
  },
  {
    id: 'srv-4',
    title: 'Regular Maintenance Cleaning',
    category: 'Home Services',
    price: 90,
    priceType: 'starting',
    currency: '$',
    rating: 4.8,
    reviewsCount: 412,
    description: 'Routine maintenance cleaning including dusting, vacuuming, mopping, and bathroom/kitchen sanitation.',
    duration: '2-3 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQlvA57Mww6Qdf7xa2GDJ58Ir05yA8rq93bFC8yhfwpCmhOGeHhBfkhRg2fusmPMzb7w45lDQbmAiglYLH_HNR5Q87O-BK64IrYmCUaG74NIC2zdnFeNwOSoI00V9S65pqaMndVuGFEfPuuRPtdp3xfA3YHXyf63xvzOCc6hza_8G8f3YeWPMb6Z2Vi0DXfBi6UrEo7fkhQYeZRJ3d48c4eddSv4TiKUAoSm7lFuA5TLDKPPjG1Cwb',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHq7uEx2R76sBrSB54MmWo0OR7TdQGI2ChOepEWll-f8OfGbQ7x2r8OohMW3vXaO170nutm7qmH0kmfqyYivWCCOvQZ9hvsrmtVgMterPUT511h1bsU0qwVbJ5k0oo4s5JycvWluFntuWYlo6s2aKIEyHF7FiE_DmcY7PM5wsDz5lWDCz_WO-MAJr-lrL4Fb-8JjfoINRAKubEGiIyVluXRM9Hb0tb32UNj34rn6w9xajD7_WZ1laP',
    isVerified: true,
    availabilityText: 'Available Today',
    location: 'Seattle, WA',
    features: [
      'High-touch Surface Disinfection',
      'HEPA Vacuuming All Rooms',
      'Kitchen Countertop & Stovetop Scrub',
      'Linen Refresh & Trash Removal'
    ]
  },
  {
    id: 'srv-5',
    title: 'Move-in / Move-out Cleaning',
    category: 'Home Services',
    price: 250,
    priceType: 'starting',
    currency: '$',
    rating: 5.0,
    reviewsCount: 310,
    description: 'Detailed cleaning designed for empty homes, ensuring a spotless fresh start for new occupants.',
    duration: '6-8 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeD5HwKNcqwBxTOYgaUjk0CCQZfjjXjmZZPAqevQXHAA_mN02t9356xUKTVy3MGC-PnlJKcb9ZBUF6MNCIeEhx6IiLgxr2iRm_KnBwGp10AHxX9dlDSHOMzz6lOiHh_YUsz-ri_Q4qhiIZlo8ImzERCgrJwbNikSRRlQGyuPI7X4C-62_A4WZE2rSZXFQdFm_nGgVgrxXe3uo2ApxuQpPDdO7ZPyfJjRfurc3CAvJ9d8ziDXGKPqU1',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHq7uEx2R76sBrSB54MmWo0OR7TdQGI2ChOepEWll-f8OfGbQ7x2r8OohMW3vXaO170nutm7qmH0kmfqyYivWCCOvQZ9hvsrmtVgMterPUT511h1bsU0qwVbJ5k0oo4s5JycvWluFntuWYlo6s2aKIEyHF7FiE_DmcY7PM5wsDz5lWDCz_WO-MAJr-lrL4Fb-8JjfoINRAKubEGiIyVluXRM9Hb0tb32UNj34rn6w9xajD7_WZ1laP',
    isVerified: true,
    availabilityText: 'Available This Week',
    location: 'Seattle, WA',
    features: [
      'Full Closet & Cabinet Interior Detailing',
      'Wall Scuff Removal & Skirting Boards',
      'Heavy Grease & Oven Extraction',
      'Deposit-back Quality Guarantee'
    ]
  },
  {
    id: 'srv-6',
    title: 'AC Precision Tune-up & Sanitization',
    category: 'AC Repair',
    price: 110,
    priceType: 'fixed',
    currency: '$',
    rating: 4.8,
    reviewsCount: 94,
    description: 'Complete HVAC coil cleaning, gas recharge inspection, duct dust clearing, and airflow optimization.',
    duration: '2 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9Qxtxy1aALtbuHsik-OkqBZV1FjVbam7XmeiuDl5WBTNAT-GF0IGnhagCamuIqHZ8I6e3grA51rjW9q9wCdH1u4SsfD6vTwCXMnILm36RwIt7wgKrLQWjka-hZYc1MojsvTCYO1yNTzGFe_VUe8nHh9OlkMsTrJsFsPH1lMpXxZrDFNzX3uTy36G-5SVDfVnGaiwICyDkpalPUQCBXxpgPvrbBRPjwthy-gGGS84RiQIDo0oW9lgQ',
    merchantId: 'merch-coolair',
    merchantName: 'CoolAir Mastercraft',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK2XSG53I462DHo7qHCJhnf77F-yXll_qUWofmqGVq-4RrqY--v8YmdE_jJl6PMdypPUqz-GS-eBVQX5S6cBWEtBWmgGmNj-kSnPzmj6IiFHbSNGum_8LGo49eC7fyrsvhpBXnXtd7cMcrH-NwE14NFYCGDn5wXvLd3pJvtT3YJMhXaAFoEeqvxFq85IWIIa9lXVtuNxrRQWrsuU5xfWBfAJsSsV95lOITUcBBZVmA2RwNgAoSfWqM',
    isVerified: true,
    availabilityText: 'Available Today',
    location: 'Seattle, WA',
    features: [
      'Condenser & Evaporator Coil Foam Wash',
      'Filter Replacement & Sanitization',
      'Thermostat Calibration Check',
      'Energy Efficiency Optimization'
    ]
  },
  {
    id: 'srv-7',
    title: 'Premium Plumbing Inspection & Jetting',
    category: 'Home Services',
    price: 150,
    priceType: 'fixed',
    currency: '$',
    rating: 4.9,
    reviewsCount: 162,
    description: 'In-depth camera line diagnostics, pressure testing, and precision clearing for residential plumbing.',
    duration: '2 Hours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0EUI9d-5Rtt3r-EYVjbt7mkTpdwaL2gPZ7tNd1RZUCttjOAxkmIlDWsE3sgYz839ycU7G9JPVLwr2eGdZMaviN8lrf2-9ZXNvVGpgfHi51s_8QwWG-Md4TV5OrB3e1uMz85UtNZAeIKr8XL0tmBjZZW6AY_xfCO0wQNUD_CkRsQ-tz6cnzJlHqnr-L08JCd5JSwUHpy7VEOc-eaw4B2UnpTS9eeSdGTvG9Mjqf6k811fjf1GA2CDZ',
    merchantId: 'merch-pipemasters',
    merchantName: 'PipeMasters Elite',
    merchantAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh-8Kdp0V6KAtiIw-Z_O3Cu9iywAo36dfl2HiR_YarnFI2TqMApx-xqqEgtixZFJ0o4awE6138Wnw_qctCHymH_60BuJWeJb_wcwgLFLv4kwgPox9jgi8R05hyTEB2HzCOQ3nD-bK_nqjGcCocj5mvXicqqk8MeY0Cjj_KRs4zaqT7tDFHKqCcCNWv3iVE69Hoz4zZW-U-lTm8UcaP9ocKXmLnFV5kEfQgDInYfjhpaKvIfFAAnqKv',
    isVerified: true,
    availabilityText: 'Available Today',
    location: 'San Francisco, CA',
    features: [
      'High-Definition Sewer Camera Scope',
      'Whole-house Static Pressure Test',
      'Corrosion & Valve Integrity Report',
      'Instant Root & Sediment Removal'
    ]
  }
];

export const PRIMARY_MERCHANT: Merchant = {
  id: 'merch-elitecleaners',
  name: 'Elite Home Cleaners',
  legalName: 'Aura Clean & Facility Services LLC',
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHq7uEx2R76sBrSB54MmWo0OR7TdQGI2ChOepEWll-f8OfGbQ7x2r8OohMW3vXaO170nutm7qmH0kmfqyYivWCCOvQZ9hvsrmtVgMterPUT511h1bsU0qwVbJ5k0oo4s5JycvWluFntuWYlo6s2aKIEyHF7FiE_DmcY7PM5wsDz5lWDCz_WO-MAJr-lrL4Fb-8JjfoINRAKubEGiIyVluXRM9Hb0tb32UNj34rn6w9xajD7_WZ1laP',
  coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfqtlKS0aIO33PSTsqdA2NFCXvWl_cxmwOGxSbFwm_ljbt8Fs8szDk7ZYScLySdxGE7rauJxvq7znuPVZb09u2n_zV0NjlPCk2gmKmhCjRexkofj3Ga4lSBRIgjb5IJpYxO31XaWID9t2aUiKMCjyL29HdxvBENdMZkbnhkybqNIfeHsxQ3HNWY0TpkCcGIozAHRJcpKrCSJcIQWCC0mlW-lIHS7ePVtEB9Wl4tXeoBi3jRH4vi6Fi',
  isVerified: true,
  rating: 4.9,
  reviewsCount: 1248,
  location: 'Seattle, WA',
  category: 'Home Services',
  description: 'The premium marketplace provider for meticulous residential and commercial sanitation. We deliver hospital-grade cleanliness with five-star luxury resort attention to detail.',
  phone: '(555) 123-4567',
  email: 'contact@elitecleaners.com',
  radiusMiles: 25,
  operatingHours: {
    weekdays: '8:00 AM - 6:00 PM',
    saturday: '9:00 AM - 4:00 PM',
    sunday: 'Closed'
  },
  services: [
    INITIAL_SERVICES[2],
    INITIAL_SERVICES[3],
    INITIAL_SERVICES[4]
  ]
};

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-101',
    customerName: 'Arjun Patel',
    customerInitials: 'AJ',
    serviceId: 'srv-1',
    serviceTitle: 'Deep Home Cleaning',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    date: 'Oct 24, 2024',
    timeSlot: '10:00 AM',
    duration: '2 Hours',
    amount: 120,
    status: 'Confirmed',
    address: '123 Corporate Blvd, Suite 400, Seattle, WA',
    createdAt: '2024-10-20'
  },
  {
    id: 'BK-102',
    customerName: 'Sarah Miller',
    customerInitials: 'SM',
    serviceId: 'srv-6',
    serviceTitle: 'AC Maintenance',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    date: 'Oct 25, 2024',
    timeSlot: '2:30 PM',
    duration: '2 Hours',
    amount: 110,
    status: 'Pending',
    address: '456 Queen Anne Ave N, Seattle, WA',
    createdAt: '2024-10-21'
  },
  {
    id: 'BK-103',
    customerName: 'Rahul Kumar',
    customerInitials: 'RK',
    serviceId: 'srv-2',
    serviceTitle: 'Plumbing Repair',
    merchantId: 'merch-flowmasters',
    merchantName: 'FlowMasters',
    date: 'Oct 26, 2024',
    timeSlot: '9:00 AM',
    duration: '1.5 Hours',
    amount: 85,
    status: 'Pending',
    address: '789 Capitol Hill St, Seattle, WA',
    createdAt: '2024-10-22'
  },
  {
    id: 'BK-104',
    customerName: 'Eleanor Richards',
    customerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARZWNbl2i_AQsEAdWXjRm5pVzWgGcunu3Y4pBu5FVnBRvhxIbXVFGWiJjYcAEn515-jpr1su9qIDINEB_sVwZ19Qiugx38mVkaJZ8CbGfk7LbggBLCOvjApKBNF4HLzW0734aQutza4YQTYM9p9uzb0DkawTXEJmZQ4PD9Mmx7fz-clDIOnDD6XKQV2nP3mxLQOLy4-ssEyoVNYcbxjynTXLOjCh1t7ZOYmwYx7OLHDP8WY9gjnV0g',
    customerPhone: '+1 (555) 019-283',
    customerInitials: 'ER',
    serviceId: 'srv-3',
    serviceTitle: 'Executive Consulting',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    date: 'Oct 24, 2024',
    timeSlot: '10:00 AM - 11:30 AM',
    duration: '1.5 Hours',
    amount: 250,
    status: 'Pending',
    address: '908 5th Ave, Seattle, WA',
    createdAt: '2024-10-21'
  },
  {
    id: 'BK-105',
    customerName: 'Marcus Vance',
    customerAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK2XSG53I462DHo7qHCJhnf77F-yXll_qUWofmqGVq-4RrqY--v8YmdE_jJl6PMdypPUqz-GS-eBVQX5S6cBWEtBWmgGmNj-kSnPzmj6IiFHbSNGum_8LGo49eC7fyrsvhpBXnXtd7cMcrH-NwE14NFYCGDn5wXvLd3pJvtT3YJMhXaAFoEeqvxFq85IWIIa9lXVtuNxrRQWrsuU5xfWBfAJsSsV95lOITUcBBZVmA2RwNgAoSfWqM',
    customerPhone: '+1 (555) 231-998',
    customerInitials: 'MV',
    serviceId: 'srv-5',
    serviceTitle: 'Financial Audit Review',
    merchantId: 'merch-elitecleaners',
    merchantName: 'Elite Home Cleaners',
    date: 'Oct 24, 2024',
    timeSlot: '1:00 PM - 3:00 PM',
    duration: '2 Hours',
    amount: 400,
    status: 'Confirmed',
    address: '1420 Bellevue Way NE, Bellevue, WA',
    createdAt: '2024-10-19'
  }
];

export const MOCK_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    authorName: 'Arjun K.',
    authorInitials: 'AK',
    rating: 5,
    date: '2 days ago',
    comment: 'Absolutely fantastic service. They managed to remove stains in the bathroom I thought were permanent. Very professional team.',
    serviceTitle: 'Deep Home Cleaning'
  },
  {
    id: 'rev-2',
    authorName: 'Jessica Lin',
    authorInitials: 'JL',
    rating: 5,
    date: '1 week ago',
    comment: 'Punctual, spotless attention to detail, and courteous staff. Our kitchen looked brand new. Will definitely book monthly.',
    serviceTitle: 'Premium Deep Cleaning'
  },
  {
    id: 'rev-3',
    authorName: 'David Miller',
    authorInitials: 'DM',
    rating: 4.8,
    date: '2 weeks ago',
    comment: 'Reliable, insured technicians who arrived right on schedule. Fixed the emergency leak in under 45 minutes.',
    serviceTitle: 'Emergency Plumbing Fix'
  }
];

export const CATEGORIES = [
  { id: 'cat-1', name: 'Home Cleaning', icon: 'cleaning_services', count: '140+ Pros' },
  { id: 'cat-2', name: 'Beauty', icon: 'face', count: '85+ Pros' },
  { id: 'cat-3', name: 'Pet Grooming', icon: 'pets', count: '62+ Pros' },
  { id: 'cat-4', name: 'AC Repair', icon: 'hvac', count: '48+ Pros' },
  { id: 'cat-5', name: 'Tutoring', icon: 'school', count: '90+ Pros' },
  { id: 'cat-6', name: 'Plumbing & Repairs', icon: 'plumbing', count: '115+ Pros' }
];
