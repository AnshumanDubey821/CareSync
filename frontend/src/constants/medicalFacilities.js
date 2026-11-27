/**
 * City coordinate defaults across major Indian metropolitan regions.
 */
export const CITY_COORDINATES = {
  Bengaluru: { lat: 12.9716, lng: 77.5946, zoom: 12 },
  Bangalore: { lat: 12.9716, lng: 77.5946, zoom: 12 },
  Mumbai: { lat: 19.0760, lng: 72.8777, zoom: 12 },
  'Delhi NCR': { lat: 28.6139, lng: 77.2090, zoom: 11 },
  Delhi: { lat: 28.6139, lng: 77.2090, zoom: 11 },
  Hyderabad: { lat: 17.3850, lng: 78.4867, zoom: 12 },
  Chennai: { lat: 13.0827, lng: 80.2707, zoom: 12 },
  Pune: { lat: 18.5204, lng: 73.8567, zoom: 12 },
  Kolkata: { lat: 22.5726, lng: 88.3639, zoom: 12 },
  Gurugram: { lat: 28.4595, lng: 77.0266, zoom: 12 },
  Mohali: { lat: 30.7046, lng: 76.7179, zoom: 12 },
  Ahmedabad: { lat: 23.0225, lng: 72.5714, zoom: 12 },
  Jaipur: { lat: 26.9124, lng: 75.7873, zoom: 12 },
  Lucknow: { lat: 26.8467, lng: 80.9462, zoom: 12 },
  Kochi: { lat: 9.9312, lng: 76.2673, zoom: 12 },
  Chandigarh: { lat: 30.7333, lng: 76.7794, zoom: 12 },
  Indore: { lat: 22.7196, lng: 75.8577, zoom: 12 },
  India: { lat: 20.5937, lng: 78.9629, zoom: 5 }
};

export const INDIAN_CITIES = [
  { label: 'All India', value: '' },
  { label: 'Bengaluru', value: 'Bengaluru' },
  { label: 'Delhi NCR', value: 'Delhi' },
  { label: 'Mumbai', value: 'Mumbai' },
  { label: 'Hyderabad', value: 'Hyderabad' },
  { label: 'Chennai', value: 'Chennai' },
  { label: 'Pune', value: 'Pune' },
  { label: 'Kolkata', value: 'Kolkata' },
  { label: 'Gurugram', value: 'Gurugram' },
  { label: 'Mohali / Chd', value: 'Mohali' },
  { label: 'Chandigarh', value: 'Chandigarh' },
  { label: 'Ahmedabad', value: 'Ahmedabad' },
  { label: 'Jaipur', value: 'Jaipur' },
  { label: 'Lucknow', value: 'Lucknow' },
  { label: 'Kochi', value: 'Kochi' },
  { label: 'Indore', value: 'Indore' }
];

export const SPECIALIZATIONS_LIST = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
  'ENT',
  'Gynecology',
  'Ophthalmology',
  'Psychiatry',
  'Pulmonology',
  'Gastroenterology',
  'Endocrinology',
  'Urology'
];

export const PLACE_TYPES_LIST = [
  { label: 'All Facilities', value: '' },
  { label: 'Hospitals', value: 'hospital' },
  { label: 'Medical Clinics', value: 'medical_clinic' },
  { label: 'Pharmacies', value: 'pharmacy' }
];

/**
 * 42 Prestigious accredited hospital facilities across major Indian metropolitan hubs.
 * Provides rich metadata, verified GPS coordinates, and reliable fallback.
 */
export const CURATED_MEDICAL_FACILITIES = [
  // Bengaluru (5)
  {
    id: 'hosp-blr-apollo',
    displayName: 'Apollo Hospitals, Bannerghatta Road',
    formattedAddress: '154/11 Bannerghatta Road, Opposite IIMB, Bengaluru, Karnataka 560076',
    latitude: 12.8962,
    longitude: 77.5986,
    rating: 4.6,
    city: 'Bengaluru',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=12.8962,77.5986',
    facilityCode: 'IN-BLR-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 250,
    exteriorImageUrl: '/api/places/photos/AV-0GLdzk_HNMGyDCiJ84F_mJLDYuXMbBosQM5s3XfjnyICqFbQy4kSSunkB1yIaGCmh0JW56zJY8_XyfSGbYIaUqOVoZiUIZ8rPR66gTosXax1acnvaDc8f5T6PVQR1_GrmVMRhR6O9AYIjC4fx7oLnZDYvZlLSdJolYn8P4t0W_KoTu9RqmNFa4luPDoDzqpcsROnxBtZRx421Nwc0mBAUgtbk0f8aKBPQH4RBz9-UFEC79RRhrFyhIGvGMOY4xbXQ-5MPbut8ylUpbVzc96vEC6-Xm8Mr6zAGSHlwT3xfBZT5BYgyuyRSFOdEc0I6lghbkNSQJVMxDqcc2NzXn_MPL-xfeGAEQWcjiCgvsjOM2J3MUsbN90LA_pH9pnPwldIFmvcGj-YaZEHcpgvdh0cGGBdyvqmUVzkA6Z3Ve6SZmJ-g2Q'
  },
  {
    id: 'hosp-blr-manipal',
    displayName: 'Manipal Hospital, Old Airport Road',
    formattedAddress: '98 HAL Old Airport Road, Kodihalli, Bengaluru, Karnataka 560017',
    latitude: 12.9585,
    longitude: 77.6483,
    rating: 4.5,
    city: 'Bengaluru',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=12.9585,77.6483',
    facilityCode: 'IN-BLR-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 650,
    exteriorImageUrl: '/api/places/photos/AV-0GLfgjox2xqsmknGc5STq0pPEeQ_69ItFiRke4TfYiBobwazI7Fyq-8myaVXJNocDii8ElKnopGmKHsLLprToxSrHzdrJUoPyP63DCMoNNgoEMtG7WXbsDkWU_WsllN-SUTx4u1rF9k33RmWpB3DmLhlCELR8Zu8ia-fAuaDuoETNCaCNldminyxezDRLlSyitFlG6BGp6H-kcxVF3G57Pl2R9QM_hKqHA43Vh9NAW4hDIaZqCE7pQ1MtsRhTgr3C7oFF0Dc2IIaalmRvXsvUlgb6J54Eztjj9o3SSLGE-vhLM5sVrEX_ofL-wnpF4SW4lc96YV2LCt-LFRquwridUbaL2GpY6k75mX6XKGQK_rMMn3qe11h91Dx-1zVQKumy1fLJZY2b4N7kO9jUe-zyasZSkVDO'
  },
  {
    id: 'hosp-blr-narayana',
    displayName: 'Narayana Institute of Cardiac Sciences',
    formattedAddress: '258/A Bommasandra Industrial Area, Anekal Taluk, Bengaluru, Karnataka 560099',
    latitude: 12.8174,
    longitude: 77.6917,
    rating: 4.7,
    city: 'Bengaluru',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=12.8174,77.6917',
    facilityCode: 'IN-BLR-03',
    accreditation: 'JCI & NABH Accredited',
    beds: 1400,
    exteriorImageUrl: '/api/places/photos/AV-0GLeFvgt4-OY3LmNAjG6CMUIFN6kuy9lzc9WQCH3kwhHZP86DLIw3s_uc7Wc8EM-jbauwj3svDTXnLJio6q92IWxc59v_fUEpyLsGD7gMwvFxLklHTzjKtj0uxN1ZRvfsxWSTWZ1WVah0MkqCx21gsCB1lvHV_FUk0tF0tHa4vBoXj9XQ1RTV_E1DBEkswrfm4k7XrKSxKimwFx56uOa7MlCQVp4AyJw3238Syk8sSJ2E1IjQq0RBwAdLGD304EKe9qTeKtO-k6IVW79hBoZ7DwWQvRCWo0d8wvRsTSXyvKe2ENP9Z7m0qSDpwkmVegn6PfspleZ43sYZ1bWmA5b1CIxVuDU4ykv8nkahzKzA1Mr-4pfsEixQdncxqKDhDbb4OmksFis50q5HHnNcwLhU9B2qA3WhnuP2dkcVsdB4MDAN'
  },
  {
    id: 'hosp-blr-fortis',
    displayName: 'Fortis Hospital, Bannerghatta Road',
    formattedAddress: '154/9 Bannerghatta Road, Opposite IIMB, Bengaluru, Karnataka 560076',
    latitude: 12.8943,
    longitude: 77.5978,
    rating: 4.4,
    city: 'Bengaluru',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=12.8943,77.5978',
    facilityCode: 'IN-BLR-04',
    accreditation: 'JCI & NABH Accredited',
    beds: 284,
    exteriorImageUrl: '/api/places/photos/AV-0GLdzk_HNMGyDCiJ84F_mJLDYuXMbBosQM5s3XfjnyICqFbQy4kSSunkB1yIaGCmh0JW56zJY8_XyfSGbYIaUqOVoZiUIZ8rPR66gTosXax1acnvaDc8f5T6PVQR1_GrmVMRhR6O9AYIjC4fx7oLnZDYvZlLSdJolYn8P4t0W_KoTu9RqmNFa4luPDoDzqpcsROnxBtZRx421Nwc0mBAUgtbk0f8aKBPQH4RBz9-UFEC79RRhrFyhIGvGMOY4xbXQ-5MPbut8ylUpbVzc96vEC6-Xm8Mr6zAGSHlwT3xfBZT5BYgyuyRSFOdEc0I6lghbkNSQJVMxDqcc2NzXn_MPL-xfeGAEQWcjiCgvsjOM2J3MUsbN90LA_pH9pnPwldIFmvcGj-YaZEHcpgvdh0cGGBdyvqmUVzkA6Z3Ve6SZmJ-g2Q'
  },
  {
    id: 'hosp-blr-aster',
    displayName: 'Aster CMI Hospital, Hebbal',
    formattedAddress: 'No. 43/42 NH 44, Sahakar Nagar, Hebbal, Bengaluru, Karnataka 560092',
    latitude: 13.0560,
    longitude: 77.5921,
    rating: 4.6,
    city: 'Bengaluru',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=13.0560,77.5921',
    facilityCode: 'IN-BLR-05',
    accreditation: 'JCI & NABH Accredited',
    beds: 500,
    exteriorImageUrl: '/api/places/photos/AV-0GLdDJojd88fj6aAqWXzIbSxYbMzyLn1TaRQS9eIOr8Mqq8MR96dIBhrtc_8xC6QCNcRfGUjDfaOB9WZGSFIIRpHJlJxciuW6olnp7svETee3l2HkS1L7eQXQDNohwii9LnrfL02m0eZJHGXNVThiK2Bo0i3hK0PF7D-0BOlvEHJLUqRSBztxGCKpEQY6CnJ_E3XzIYNEkCwLmOaCzxaddS5E-TeoJ6f0q4dze0NLXkx-2AYkYtDQMBPTKmUFvTKNRS6QU6psBg9SCGOXfNPartnemXWeyQU6iNg_axwIpHD_8KL_uG_6ZwkDrd3Z45qsWv9IAD6SeyQ8_5NugXZarHO155xsMb6T94_bFV5feULYxj4IoFj-Tot4dXZ91w75Z-TeyexozwLsdo8pMT4KxIjGj25k'
  },

  // Delhi NCR (7)
  {
    id: 'hosp-del-max',
    displayName: 'Max Super Speciality Hospital, Saket',
    formattedAddress: '1, 2 Press Enclave Road, Mandir Marg, Saket, New Delhi 110017',
    latitude: 28.5280,
    longitude: 77.2114,
    rating: 4.6,
    city: 'Delhi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.5280,77.2114',
    facilityCode: 'IN-DL-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 500,
    exteriorImageUrl: '/api/places/photos/AV-0GLfgIEwqTjwAnTPa-gVydjSSc3z8xGy16LKZd3WLqybuwr4TN0oLWVnqap9sh5_RmWXXrpAq5UKxA_qg9f8BMQnpSX8JWUrnusvXVhp_EIEDkHmm9OAEseW4-KSytlqXxoLrlTig-_pMxC-9LxU2E9MCVPxz2__R3XmPb0o2pSeu_EmX6L8VOyT_oyXjReaXSnhLxBFRONO_9o0Y85Va8ERfFUR9GufV3BjZhebYx99bfaywRQL_S8JMVNgn1ZHEHGPKThVyZqh1xg1k19aEPIsO3QPPQo75nNf2HaWP3a5mJNXOhxBSdEB1e45AggMY133ZBVANjmKUASyqgGPvqb632tjZqSj0L0lFofmeCOPAmG-3VflwtBs0ioXGCmhVryA42hCyiYH73RDYD_xGCNTJSwg'
  },
  {
    id: 'hosp-del-gangaram',
    displayName: 'Sir Ganga Ram Hospital, Rajinder Nagar',
    formattedAddress: 'Sir Ganga Ram Hospital Marg, Old Rajinder Nagar, New Delhi 110060',
    latitude: 28.6389,
    longitude: 77.1897,
    rating: 4.5,
    city: 'Delhi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.6389,77.1897',
    facilityCode: 'IN-DL-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 675,
    exteriorImageUrl: '/api/places/photos/AV-0GLeogS-7q708kw7P9HCPnYqT-bbdR6WxWuUXC4vEF0OO0FATVooycSTKmtHVlVsE1E4X9S3bSjcB9BH_0EIWVtBw_AXB6SXT07ThwIzRQKxAF1Ti5yD8fc37UGAE4-Y7kuj_9bABxngeiyXEbuHOsL942gxEZqamho527zV9Kx0kr5i9p1Lvd8LmYUtCphO2rwQOKawgMA889kmvcjhmMkIxnCYohG_Qt6ZPBkHV7X-hAaXSre91TrNX5qDxt0X-xfgOLusvAGD8HNt8Vt1UuvkJImcWFoDOXPIOosoRpesdfvKlSHBXvYbsf3KhWGaCGFsh5lGStVwM63MRrbuxTXZ6TdN2pYCUOoHe-4JGYyEuFMsdf5iL_F_Yx2nDJBLNay0qgPxdjVHt7OP86BobSsd6v6S8EK4'
  },
  {
    id: 'hosp-del-aiims',
    displayName: 'All India Institute of Medical Sciences (AIIMS)',
    formattedAddress: 'Sri Aurobindo Marg, Ansari Nagar East, New Delhi 110029',
    latitude: 28.5672,
    longitude: 77.2100,
    rating: 4.8,
    city: 'Delhi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.5672,77.2100',
    facilityCode: 'IN-DL-03',
    accreditation: 'Apex National Institute',
    beds: 2478,
    exteriorImageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/AIIMS_New_Delhi.jpg/800px-AIIMS_New_Delhi.jpg'
  },
  {
    id: 'hosp-del-apollo',
    displayName: 'Indraprastha Apollo Hospitals, Sarita Vihar',
    formattedAddress: 'Delhi-Mathura Road, Sarita Vihar, New Delhi 110076',
    latitude: 28.5385,
    longitude: 77.2847,
    rating: 4.5,
    city: 'Delhi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.5385,77.2847',
    facilityCode: 'IN-DL-04',
    accreditation: 'JCI & NABH Accredited',
    beds: 710,
    exteriorImageUrl: '/api/places/photos/AV-0GLeprMaFv53NhtfPFq50slWjmvNQLsNvnx2hpNs8j9LQnglFTglwc1l2vvtQisVxaVblvuicN-UGg3833Z-gw3BNT_72r8F5YNzlYDlDxZkX860xto_EFWbj267ptmQ6qUPsKVPE72MhYg67jM5yYLDE_fx5uPS0spf2wRH_f4tt8mBxP_HyH5S6reqXGbQECrDqiWxlMmjsacdJFseQDqGL4Gxn4rUVM2zRYbWbD4_ghoFKpQ-sMIJ9hb6K5IHoZ9e_vjf7K30rGCkyNyskDTzKtPsxGIoVvmcLx_Ck8Gpti-3nWGAPp3zOt1bH44BR4jhdgiZkOz99Hc97M8NhyEyHDoe6eHbIh3tKWjM058o3qo79q9alssVUCd1K0CbO1a5G-P8fb50Mzlvey02gBUPuBuU'
  },
  {
    id: 'hosp-del-blkmax',
    displayName: 'BLK-Max Super Speciality Hospital, Karol Bagh',
    formattedAddress: 'Pusa Road, Radha Soami Satsang, Karol Bagh, New Delhi 110005',
    latitude: 28.6441,
    longitude: 77.1793,
    rating: 4.5,
    city: 'Delhi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.6441,77.1793',
    facilityCode: 'IN-DL-05',
    accreditation: 'JCI & NABH Accredited',
    beds: 650,
    exteriorImageUrl: '/api/places/photos/AV-0GLdwMhJugzpnLTNnzFkgOjkSWFm6uSAgeQwZ6fIImuc9qPbvmkQazsRpne6espebRQ2NC2g9RNFgUOuJbK4EpEAuSIpTzVzBsWUXFa1sZgfAIuRWtAC1I6cj6N74DE-9M9OZhk5FgUJ-hvGlIUInYVoJsmZ9tP8aGJE8aciq2_W1utcN1yEc0zN44P-w4g-Ud0AAD3s957IL1IEcmkwC5UUXBUshOQKt5xnZrkUB0rEnLzjzCkGhXaCd-Ylgvu-T7O4LhWDaSAot4RVXU_GxI4JP9LECUy73hi-3biPNXGfzvO0ObvDjVEff0Nmp6frEgVJS5e6H2CuUgharpFStwJiZQVupki49AVlGmJihQbdl4HMDZYZd6s88Ii63XhT-PpQwtziG7dMSDNM7dacrNp9dBoL1Cfg'
  },
  {
    id: 'hosp-ggn-fortis',
    displayName: 'Fortis Memorial Research Institute, Gurugram',
    formattedAddress: 'Sector 44, Opposite HUDA City Centre, Gurugram, Haryana 122002',
    latitude: 28.4554,
    longitude: 77.0722,
    rating: 4.5,
    city: 'Gurugram',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.4554,77.0722',
    facilityCode: 'IN-GGN-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 300,
    exteriorImageUrl: '/api/places/photos/AV-0GLdNJicIeZJkW66uoMxHJbjurbvEj7Y0OCg1Lpo4cIsI-H6jAlBZGmNUM3PI8MXm335THxgQYtrEJGbdC0AeNd6q02DWb7vkhSHTov4FpL0aa7Xk86_O5QF39DnuEh99gXF_bxjvOI3bfRRSLHJYOnZWwb0055mIUkrumzma8dRDN95U0p3BWhxN3OLLVkxH6QjThzygF0aJD2l3QBVCswtkCfR53azzrNvMxPa7X10V4C6EC5I1q1Zn67vKLDsdLXRmUprTuq5c3gpxdGY1iShhdWBxXvcWm_lYWRJSjWKNEHj7FK9fQ3UVgIkAGvnbGgzMmAl8kxL9pri_TLdz3H6ABkYvQc36MwwjWsz6WNcBHJ4ilGs0GUIMDDUsVlZiAMerQnDPOm6GoqIs0G17UYhZRcKywEB3eVWbwr-cLTEIxg'
  },
  {
    id: 'hosp-ggn-medanta',
    displayName: 'Medanta - The Medicity, Gurugram',
    formattedAddress: 'CH Bakhtawar Singh Road, Sector 38, Gurugram, Haryana 122001',
    latitude: 28.4393,
    longitude: 77.0427,
    rating: 4.6,
    city: 'Gurugram',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=28.4393,77.0427',
    facilityCode: 'IN-GGN-02',
    accreditation: 'JCI & NABH Accredited',
    beds: 1250,
    exteriorImageUrl: '/api/places/photos/AV-0GLfipkstW9LKNkG0SbDBbDXua0e6sXKsOxeuNKKtP0fYKJoUn3X6LjlhoyE6hAa6y8hMMdwI4B2XcK0OYlNX2DZVlAC_zi_tZq-8lf9nhB9VGd8FZPDFGtZiFw0hYhaCz-n9Rl-PWRCH_etJfhRFygsI1ggBCE0_5EraCtKtZYhvSTiNlQ8dYwHxpg1tIC2Wvsmt86ApYpIq0PmP0VmwIxrzWxSUHu6EKraErHzi2pLEP84H9CUAuwq7bC43qOjgmGzyE7Xbulo5slpQPzvnj3E8Rigi-Ia_DZAWmSbDMLMWyMuk270eT3j5QZtVG2P5dYtEbBaunC-CT4guuR5kn6FLMYrLUOIFfMwvHKj7Hs0xMIP27WXYDun5Ic3h5uGFXL8yZaRxCYSmW93qa1QQjbsSJeg'
  },

  // Mumbai (4)
  {
    id: 'hosp-mum-kokilaben',
    displayName: 'Kokilaben Dhirubhai Ambani Hospital',
    formattedAddress: 'Rao Saheb Patwardhan Marg, Four Bungalows, Andheri West, Mumbai, Maharashtra 400053',
    latitude: 19.1312,
    longitude: 72.8252,
    rating: 4.6,
    city: 'Mumbai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=19.1312,72.8252',
    facilityCode: 'IN-MUM-01',
    accreditation: 'JCI, NABH & CAP Accredited',
    beds: 750,
    exteriorImageUrl: '/api/places/photos/AV-0GLfKrnkE8oICY42u9Xfx6VlMRPGKkpqp1tWCm8MiTYlHO2cK_skAVypHGSL9BTmXlNbR12VBnWZ_NuD-vEcrKuvG8TG0RiLwOIhxpHxWpBG2F1i-qHRQgI5tJFkecDMi78qD7hsARQlVWlN5UN_iAcK4-iyNk8sOOvifX5fV_Hh1dO623MlX4A6k_d1b4L3rDVRbqUt9N3ufE-WIUem7cKX1dCnVMf9iOzwnlNbslWEy5E0Newv0TOojg8ad9unGrEKJ_tuAhZ30DPnyQsB5Happ6hCP_wQ46FZaw6hxSbG0pDPJeH2O_y_LTtfYv-Z0CrM_xHKrtrarcKnmGceN3y1gi3x0MiQoNGN7PI4hNMvsuWTcIUd7MIv9BMHKCH_mUvFHbAwuPz16BqnBAoDEimWnVe3xzwU'
  },
  {
    id: 'hosp-mum-lilavati',
    displayName: 'Lilavati Hospital and Research Centre',
    formattedAddress: 'A-791 Bandra Reclamation, Bandra West, Mumbai, Maharashtra 400050',
    latitude: 19.0518,
    longitude: 72.8294,
    rating: 4.5,
    city: 'Mumbai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=19.0518,72.8294',
    facilityCode: 'IN-MUM-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 314,
    exteriorImageUrl: '/api/places/photos/AV-0GLfhL7UJU1xqtpPCf_FOdbfcZb4skqWHYy2_TLG1mig1cKNiCr5qXGVQTj_XcQ-mXHyK0kzRzMJ5j2juXIMFcs5ZQvah94CP2ZIe3JupJ2KIYeLBNhxFSNCm4eCbGFnWUa3O4g8g1odQtYnWZVHomlVrwWk1asz0efeSLy51U7UdWGdkoLYN7ywg8TtyBwMFPMQdMe-awibs0RgCMyLNCZAPpHLGo-bLcgiNk_4NazwKukCWW1Hv9BQDzDOIDtp4rWVHp1EOIFeTwpgasbj3ULrCl54zsrHMvSqOJf-5ItWmXB6TcZGzJDSXeN0apEciVAL014doVmZFM9uWeFQfnCRViMoGHRUu2MGZydERrhCRPtIYp32WcJ3z3-QJqLoh-pgwH5hEP73Ky_8rag7QdC74j20t55TXCyE0sPIL0JJU'
  },
  {
    id: 'hosp-mum-tata',
    displayName: 'Tata Memorial Hospital, Parel',
    formattedAddress: 'Dr. E Borges Road, Parel, Mumbai, Maharashtra 400012',
    latitude: 19.0047,
    longitude: 72.8431,
    rating: 4.7,
    city: 'Mumbai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=19.0047,72.8431',
    facilityCode: 'IN-MUM-03',
    accreditation: 'Apex Cancer Care & Research',
    beds: 629,
    exteriorImageUrl: '/api/places/photos/AV-0GLeZO9BKdkcuFbKiGHYLJB4arqTe1H932C8Unw4rHRr7Ad-1zyhcAfO-ndljC2FiBteNC_qKRdYDjnbXZEbOQh7pkxOfNSDnFYYMHReqAw0mZDwCqg0woY1J0GiSdI8odhlCLchi4B2oyfXjpBKlkI9A6IVOedFJlY0TFa1yhkLpKS93huL_Dq2RMZd74lf7QzShOlypIHmMoshM_GEwhyFSW2sIwGNX58s2SJjtIMFVQYW2gQA1jAIS7At8uNvtFJujq1JZQTSpWAlJbe6TtmKoRYCZQ8LIetu4PWWZWSo4jvBw7TVE9-iI2Q78jh3I5o7_ZDoQYbXes_wa4BdRP_lLjywx4BZZ9j1k_jwzHCmiks3l6jtyvIAcrfgIni7XDmDowzX7OY3Ope9T4Ia8cK72cFz1xvM'
  },
  {
    id: 'hosp-mum-reliance',
    displayName: 'Sir H.N. Reliance Foundation Hospital',
    formattedAddress: 'Raja Ram Mohan Roy Road, Prarthana Samaj, Girgaon, Mumbai, Maharashtra 400004',
    latitude: 18.9586,
    longitude: 72.8194,
    rating: 4.6,
    city: 'Mumbai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=18.9586,72.8194',
    facilityCode: 'IN-MUM-04',
    accreditation: 'JCI & NABH Accredited',
    beds: 345,
    exteriorImageUrl: '/api/places/photos/AV-0GLfKrnkE8oICY42u9Xfx6VlMRPGKkpqp1tWCm8MiTYlHO2cK_skAVypHGSL9BTmXlNbR12VBnWZ_NuD-vEcrKuvG8TG0RiLwOIhxpHxWpBG2F1i-qHRQgI5tJFkecDMi78qD7hsARQlVWlN5UN_iAcK4-iyNk8sOOvifX5fV_Hh1dO623MlX4A6k_d1b4L3rDVRbqUt9N3ufE-WIUem7cKX1dCnVMf9iOzwnlNbslWEy5E0Newv0TOojg8ad9unGrEKJ_tuAhZ30DPnyQsB5Happ6hCP_wQ46FZaw6hxSbG0pDPJeH2O_y_LTtfYv-Z0CrM_xHKrtrarcKnmGceN3y1gi3x0MiQoNGN7PI4hNMvsuWTcIUd7MIv9BMHKCH_mUvFHbAwuPz16BqnBAoDEimWnVe3xzwU'
  },

  // Hyderabad (4)
  {
    id: 'hosp-hyd-apollo',
    displayName: 'Apollo Health City, Jubilee Hills',
    formattedAddress: 'Road No 72, Film Nagar, Jubilee Hills, Hyderabad, Telangana 500033',
    latitude: 17.4193,
    longitude: 78.4116,
    rating: 4.6,
    city: 'Hyderabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=17.4193,78.4116',
    facilityCode: 'IN-HYD-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 550,
    exteriorImageUrl: '/api/places/photos/AV-0GLfMUbLlWPR1frjkYV9sjP1y6bMPoEPM1i5iIbb9hidRGUDzG4jHE_G3nIfDbxf_3re7l7xxmnLE8ncugxTPwNjBhp2M9yiiQnwwEqf3g4lm74D80MlN_J-Q3Nb3n4ZwcxayEY2uPmaKvGUivexVR-980pwKUagiRAn0GLwjSXMoyF0Qd0nDQHuITpZHYMhulXvPHr4JRoVDw1TFhLlFTA0Vk_-K45ZTiSe26w3-1mTvh6CsaC7iDZ6q1eQqfMTcDzyh8QmL0hhZmf_FvMPaQX6sZjr-gZsLGV351jrq7osflbByGZOFlSUT2bih6iiNlUSmNllSGMIiM7JgbdLpVr_4kX9uZWefWRBxkrsFguZV1nQVCjvBLfDKwVvyA7yo3K0B7mP3Rokxjtoh_W-LnRx80tOsdE0'
  },
  {
    id: 'hosp-hyd-yashoda',
    displayName: 'Yashoda Hospitals, Somajiguda',
    formattedAddress: 'Raj Bhavan Road, Matha Nagar, Somajiguda, Hyderabad, Telangana 500082',
    latitude: 17.4260,
    longitude: 78.4539,
    rating: 4.5,
    city: 'Hyderabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=17.4260,78.4539',
    facilityCode: 'IN-HYD-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 600,
    exteriorImageUrl: '/api/places/photos/AV-0GLfMUbLlWPR1frjkYV9sjP1y6bMPoEPM1i5iIbb9hidRGUDzG4jHE_G3nIfDbxf_3re7l7xxmnLE8ncugxTPwNjBhp2M9yiiQnwwEqf3g4lm74D80MlN_J-Q3Nb3n4ZwcxayEY2uPmaKvGUivexVR-980pwKUagiRAn0GLwjSXMoyF0Qd0nDQHuITpZHYMhulXvPHr4JRoVDw1TFhLlFTA0Vk_-K45ZTiSe26w3-1mTvh6CsaC7iDZ6q1eQqfMTcDzyh8QmL0hhZmf_FvMPaQX6sZjr-gZsLGV351jrq7osflbByGZOFlSUT2bih6iiNlUSmNllSGMIiM7JgbdLpVr_4kX9uZWefWRBxkrsFguZV1nQVCjvBLfDKwVvyA7yo3K0B7mP3Rokxjtoh_W-LnRx80tOsdE0'
  },
  {
    id: 'hosp-hyd-kims',
    displayName: 'KIMS Hospitals, Secunderabad',
    formattedAddress: '1-8-31/1 Minister Road, Krishna Nagar Colony, Secunderabad, Telangana 500003',
    latitude: 17.4385,
    longitude: 78.4877,
    rating: 4.5,
    city: 'Hyderabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=17.4385,78.4877',
    facilityCode: 'IN-HYD-03',
    accreditation: 'NABH & NABL Accredited',
    beds: 1000,
    exteriorImageUrl: '/api/places/photos/AV-0GLfMUbLlWPR1frjkYV9sjP1y6bMPoEPM1i5iIbb9hidRGUDzG4jHE_G3nIfDbxf_3re7l7xxmnLE8ncugxTPwNjBhp2M9yiiQnwwEqf3g4lm74D80MlN_J-Q3Nb3n4ZwcxayEY2uPmaKvGUivexVR-980pwKUagiRAn0GLwjSXMoyF0Qd0nDQHuITpZHYMhulXvPHr4JRoVDw1TFhLlFTA0Vk_-K45ZTiSe26w3-1mTvh6CsaC7iDZ6q1eQqfMTcDzyh8QmL0hhZmf_FvMPaQX6sZjr-gZsLGV351jrq7osflbByGZOFlSUT2bih6iiNlUSmNllSGMIiM7JgbdLpVr_4kX9uZWefWRBxkrsFguZV1nQVCjvBLfDKwVvyA7yo3K0B7mP3Rokxjtoh_W-LnRx80tOsdE0'
  },
  {
    id: 'hosp-hyd-care',
    displayName: 'Care Hospitals, Banjara Hills',
    formattedAddress: 'Road No 1, Prem Nagar, Banjara Hills, Hyderabad, Telangana 500034',
    latitude: 17.4161,
    longitude: 78.4483,
    rating: 4.4,
    city: 'Hyderabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=17.4161,78.4483',
    facilityCode: 'IN-HYD-04',
    accreditation: 'NABH Accredited',
    beds: 435,
    exteriorImageUrl: '/api/places/photos/AV-0GLfMUbLlWPR1frjkYV9sjP1y6bMPoEPM1i5iIbb9hidRGUDzG4jHE_G3nIfDbxf_3re7l7xxmnLE8ncugxTPwNjBhp2M9yiiQnwwEqf3g4lm74D80MlN_J-Q3Nb3n4ZwcxayEY2uPmaKvGUivexVR-980pwKUagiRAn0GLwjSXMoyF0Qd0nDQHuITpZHYMhulXvPHr4JRoVDw1TFhLlFTA0Vk_-K45ZTiSe26w3-1mTvh6CsaC7iDZ6q1eQqfMTcDzyh8QmL0hhZmf_FvMPaQX6sZjr-gZsLGV351jrq7osflbByGZOFlSUT2bih6iiNlUSmNllSGMIiM7JgbdLpVr_4kX9uZWefWRBxkrsFguZV1nQVCjvBLfDKwVvyA7yo3K0B7mP3Rokxjtoh_W-LnRx80tOsdE0'
  },

  // Chennai (4)
  {
    id: 'hosp-chn-apollo',
    displayName: 'Apollo Speciality Hospitals, Chennai',
    formattedAddress: '320 Mount Road, Teynampet, Chennai, Tamil Nadu 600035',
    latitude: 13.0368,
    longitude: 80.2483,
    rating: 4.5,
    city: 'Chennai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=13.0368,80.2483',
    facilityCode: 'IN-CHE-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 560,
    exteriorImageUrl: '/api/places/photos/AV-0GLdhxIxYJa9HQfYTG-ccg0e47-BIHHp25Uf4dYMFsjf1v9VG2mdZM9vaafv6JdXMvRJK1vRynNxfeTBVe7wXPSUVrqSZRumTzr3VwhkngLlwzbUkyt3yJExhJL7Dg9YbUn3TEA1H9uJ4fRGlk-4r-PPn176jZrNyMPgZTuLd4cavl7ZaS3XHMHUzI0brxZSnqGKoWcXqAecBjCtLVVdHbi26S9izUH1w6W-bX0wbOyuJjJzakJE2F2r6VG_cmZ6p5X7OLmD9TaM2wdi2QrWxGuvkVlC25NQVrPIRtZ6shaAGvwA6a4rk4FI0OMh7gQUCoYpfm-T2iNqb9VL3qKLYQL3ZceWTddX0Ha8sdv6dvHRvOpoblQ90fBPGQAnQaJUxgSudY5WS7E2KdXVzvhnosrSd7tuuGX421XZvbmIxTVQ2TA'
  },
  {
    id: 'hosp-chn-gleneagles',
    displayName: 'Gleneagles Global Health City',
    formattedAddress: '439 Cheran Nagar, Perumbakkam, Chennai, Tamil Nadu 600100',
    latitude: 12.9067,
    longitude: 80.1983,
    rating: 4.5,
    city: 'Chennai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=12.9067,80.1983',
    facilityCode: 'IN-CHE-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 1000,
    exteriorImageUrl: '/api/places/photos/AV-0GLdhxIxYJa9HQfYTG-ccg0e47-BIHHp25Uf4dYMFsjf1v9VG2mdZM9vaafv6JdXMvRJK1vRynNxfeTBVe7wXPSUVrqSZRumTzr3VwhkngLlwzbUkyt3yJExhJL7Dg9YbUn3TEA1H9uJ4fRGlk-4r-PPn176jZrNyMPgZTuLd4cavl7ZaS3XHMHUzI0brxZSnqGKoWcXqAecBjCtLVVdHbi26S9izUH1w6W-bX0wbOyuJjJzakJE2F2r6VG_cmZ6p5X7OLmD9TaM2wdi2QrWxGuvkVlC25NQVrPIRtZ6shaAGvwA6a4rk4FI0OMh7gQUCoYpfm-T2iNqb9VL3qKLYQL3ZceWTddX0Ha8sdv6dvHRvOpoblQ90fBPGQAnQaJUxgSudY5WS7E2KdXVzvhnosrSd7tuuGX421XZvbmIxTVQ2TA'
  },
  {
    id: 'hosp-chn-fortis',
    displayName: 'Fortis Malar Hospital, Adyar',
    formattedAddress: 'No. 52 1st Main Road, Gandhi Nagar, Adyar, Chennai, Tamil Nadu 600020',
    latitude: 13.0067,
    longitude: 80.2569,
    rating: 4.3,
    city: 'Chennai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=13.0067,80.2569',
    facilityCode: 'IN-CHE-03',
    accreditation: 'NABH & NABL Accredited',
    beds: 180,
    exteriorImageUrl: '/api/places/photos/AV-0GLdhxIxYJa9HQfYTG-ccg0e47-BIHHp25Uf4dYMFsjf1v9VG2mdZM9vaafv6JdXMvRJK1vRynNxfeTBVe7wXPSUVrqSZRumTzr3VwhkngLlwzbUkyt3yJExhJL7Dg9YbUn3TEA1H9uJ4fRGlk-4r-PPn176jZrNyMPgZTuLd4cavl7ZaS3XHMHUzI0brxZSnqGKoWcXqAecBjCtLVVdHbi26S9izUH1w6W-bX0wbOyuJjJzakJE2F2r6VG_cmZ6p5X7OLmD9TaM2wdi2QrWxGuvkVlC25NQVrPIRtZ6shaAGvwA6a4rk4FI0OMh7gQUCoYpfm-T2iNqb9VL3qKLYQL3ZceWTddX0Ha8sdv6dvHRvOpoblQ90fBPGQAnQaJUxgSudY5WS7E2KdXVzvhnosrSd7tuuGX421XZvbmIxTVQ2TA'
  },
  {
    id: 'hosp-chn-miot',
    displayName: 'MIOT International Hospital',
    formattedAddress: '4/112 Mount Poonamallee High Road, Manapakkam, Chennai, Tamil Nadu 600089',
    latitude: 13.0232,
    longitude: 80.1772,
    rating: 4.5,
    city: 'Chennai',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=13.0232,80.1772',
    facilityCode: 'IN-CHE-04',
    accreditation: 'NABH & NABL Accredited',
    beds: 1000,
    exteriorImageUrl: '/api/places/photos/AV-0GLdhxIxYJa9HQfYTG-ccg0e47-BIHHp25Uf4dYMFsjf1v9VG2mdZM9vaafv6JdXMvRJK1vRynNxfeTBVe7wXPSUVrqSZRumTzr3VwhkngLlwzbUkyt3yJExhJL7Dg9YbUn3TEA1H9uJ4fRGlk-4r-PPn176jZrNyMPgZTuLd4cavl7ZaS3XHMHUzI0brxZSnqGKoWcXqAecBjCtLVVdHbi26S9izUH1w6W-bX0wbOyuJjJzakJE2F2r6VG_cmZ6p5X7OLmD9TaM2wdi2QrWxGuvkVlC25NQVrPIRtZ6shaAGvwA6a4rk4FI0OMh7gQUCoYpfm-T2iNqb9VL3qKLYQL3ZceWTddX0Ha8sdv6dvHRvOpoblQ90fBPGQAnQaJUxgSudY5WS7E2KdXVzvhnosrSd7tuuGX421XZvbmIxTVQ2TA'
  },

  // Pune (3)
  {
    id: 'hosp-pne-ruby',
    displayName: 'Ruby Hall Clinic, Pune',
    formattedAddress: '40 Sassoon Road, Sangamvadi, Pune, Maharashtra 411001',
    latitude: 18.5332,
    longitude: 73.8767,
    rating: 4.5,
    city: 'Pune',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=18.5332,73.8767',
    facilityCode: 'IN-PUN-01',
    accreditation: 'NABH, NABL & cGreen',
    beds: 800,
    exteriorImageUrl: '/api/places/photos/AV-0GLfhL7UJU1xqtpPCf_FOdbfcZb4skqWHYy2_TLG1mig1cKNiCr5qXGVQTj_XcQ-mXHyK0kzRzMJ5j2juXIMFcs5ZQvah94CP2ZIe3JupJ2KIYeLBNhxFSNCm4eCbGFnWUa3O4g8g1odQtYnWZVHomlVrwWk1asz0efeSLy51U7UdWGdkoLYN7ywg8TtyBwMFPMQdMe-awibs0RgCMyLNCZAPpHLGo-bLcgiNk_4NazwKukCWW1Hv9BQDzDOIDtp4rWVHp1EOIFeTwpgasbj3ULrCl54zsrHMvSqOJf-5ItWmXB6TcZGzJDSXeN0apEciVAL014doVmZFM9uWeFQfnCRViMoGHRUu2MGZydERrhCRPtIYp32WcJ3z3-QJqLoh-pgwH5hEP73Ky_8rag7QdC74j20t55TXCyE0sPIL0JJU'
  },
  {
    id: 'hosp-pne-jehangir',
    displayName: 'Jehangir Hospital, Pune',
    formattedAddress: '32 Sasoon Road, Opposite Railway Station, Pune, Maharashtra 411001',
    latitude: 18.5283,
    longitude: 73.8760,
    rating: 4.4,
    city: 'Pune',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=18.5283,73.8760',
    facilityCode: 'IN-PUN-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 350,
    exteriorImageUrl: '/api/places/photos/AV-0GLfKrnkE8oICY42u9Xfx6VlMRPGKkpqp1tWCm8MiTYlHO2cK_skAVypHGSL9BTmXlNbR12VBnWZ_NuD-vEcrKuvG8TG0RiLwOIhxpHxWpBG2F1i-qHRQgI5tJFkecDMi78qD7hsARQlVWlN5UN_iAcK4-iyNk8sOOvifX5fV_Hh1dO623MlX4A6k_d1b4L3rDVRbqUt9N3ufE-WIUem7cKX1dCnVMf9iOzwnlNbslWEy5E0Newv0TOojg8ad9unGrEKJ_tuAhZ30DPnyQsB5Happ6hCP_wQ46FZaw6hxSbG0pDPJeH2O_y_LTtfYv-Z0CrM_xHKrtrarcKnmGceN3y1gi3x0MiQoNGN7PI4hNMvsuWTcIUd7MIv9BMHKCH_mUvFHbAwuPz16BqnBAoDEimWnVe3xzwU'
  },
  {
    id: 'hosp-pne-sahyadri',
    displayName: 'Sahyadri Super Speciality Hospital, Deccan',
    formattedAddress: 'Plot No. 30 C, Erandwane, Deccan Gymkhana, Pune, Maharashtra 411004',
    latitude: 18.5134,
    longitude: 73.8378,
    rating: 4.4,
    city: 'Pune',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=18.5134,73.8378',
    facilityCode: 'IN-PUN-03',
    accreditation: 'NABH Accredited',
    beds: 200,
    exteriorImageUrl: '/api/places/photos/AV-0GLfhL7UJU1xqtpPCf_FOdbfcZb4skqWHYy2_TLG1mig1cKNiCr5qXGVQTj_XcQ-mXHyK0kzRzMJ5j2juXIMFcs5ZQvah94CP2ZIe3JupJ2KIYeLBNhxFSNCm4eCbGFnWUa3O4g8g1odQtYnWZVHomlVrwWk1asz0efeSLy51U7UdWGdkoLYN7ywg8TtyBwMFPMQdMe-awibs0RgCMyLNCZAPpHLGo-bLcgiNk_4NazwKukCWW1Hv9BQDzDOIDtp4rWVHp1EOIFeTwpgasbj3ULrCl54zsrHMvSqOJf-5ItWmXB6TcZGzJDSXeN0apEciVAL014doVmZFM9uWeFQfnCRViMoGHRUu2MGZydERrhCRPtIYp32WcJ3z3-QJqLoh-pgwH5hEP73Ky_8rag7QdC74j20t55TXCyE0sPIL0JJU'
  },

  // Kolkata (3)
  {
    id: 'hosp-kol-manipal',
    displayName: 'Manipal Hospital, Salt Lake',
    formattedAddress: 'Broadway, IB Block, Sector III, Bidhannagar, Kolkata, West Bengal 700098',
    latitude: 22.5701,
    longitude: 88.4068,
    rating: 4.5,
    city: 'Kolkata',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=22.5701,88.4068',
    facilityCode: 'IN-KOL-01',
    accreditation: 'NABH & NABL Accredited',
    beds: 400,
    exteriorImageUrl: '/api/places/photos/AV-0GLd2hXJLQSfcguPWklxNEnBMJE5d7ARHKt_mTJWbYfky_Uzw9FIgtgRrRxuiz8F-r6feAXBqGAq6MvFklfklxupZmXveXPbMTkM0vgMDQL4zvWECLjIVWTlIaMukx54V6Ak8Zh30bkBT6NjnyDoGhjpbdjYfoF9AHNumIEd35K6lfBPaNfdl1QjvVJKZ5s27fmxs7BTRHAsCJ1ffyRS5jttn1v3v6OJOdEemA9K9XSXormW3WVR_g6NfWD6Hc99H7dnDWAXJIrMicmJJ35xOQE_OPncQW7X055FkbiNoKapnJApFq4fiRAgkRxMMwPxFhlrY-wmMVw7wHAgjg8wTmLbMm5nChBeMXSNqOa5G1kzBfM-7rm5UV4puo21rQ3TwuOh07eCshlbr9cci8Bg34GCulcTA'
  },
  {
    id: 'hosp-kol-apollo',
    displayName: 'Apollo Multispeciality Hospitals, Kolkata',
    formattedAddress: '58 Canal Circular Road, Kadapara, Phool Bagan, Kolkata, West Bengal 700054',
    latitude: 22.5732,
    longitude: 88.3995,
    rating: 4.5,
    city: 'Kolkata',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=22.5732,88.3995',
    facilityCode: 'IN-KOL-02',
    accreditation: 'JCI & NABH Accredited',
    beds: 700,
    exteriorImageUrl: '/api/places/photos/AV-0GLd2hXJLQSfcguPWklxNEnBMJE5d7ARHKt_mTJWbYfky_Uzw9FIgtgRrRxuiz8F-r6feAXBqGAq6MvFklfklxupZmXveXPbMTkM0vgMDQL4zvWECLjIVWTlIaMukx54V6Ak8Zh30bkBT6NjnyDoGhjpbdjYfoF9AHNumIEd35K6lfBPaNfdl1QjvVJKZ5s27fmxs7BTRHAsCJ1ffyRS5jttn1v3v6OJOdEemA9K9XSXormW3WVR_g6NfWD6Hc99H7dnDWAXJIrMicmJJ35xOQE_OPncQW7X055FkbiNoKapnJApFq4fiRAgkRxMMwPxFhlrY-wmMVw7wHAgjg8wTmLbMm5nChBeMXSNqOa5G1kzBfM-7rm5UV4puo21rQ3TwuOh07eCshlbr9cci8Bg34GCulcTA'
  },
  {
    id: 'hosp-kol-fortis',
    displayName: 'Fortis Hospital Anandapur, Kolkata',
    formattedAddress: '730 Anandapur, E.M. Bypass Road, Kolkata, West Bengal 700107',
    latitude: 22.5186,
    longitude: 88.4011,
    rating: 4.4,
    city: 'Kolkata',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=22.5186,88.4011',
    facilityCode: 'IN-KOL-03',
    accreditation: 'NABH & NABL Accredited',
    beds: 400,
    exteriorImageUrl: '/api/places/photos/AV-0GLd2hXJLQSfcguPWklxNEnBMJE5d7ARHKt_mTJWbYfky_Uzw9FIgtgRrRxuiz8F-r6feAXBqGAq6MvFklfklxupZmXveXPbMTkM0vgMDQL4zvWECLjIVWTlIaMukx54V6Ak8Zh30bkBT6NjnyDoGhjpbdjYfoF9AHNumIEd35K6lfBPaNfdl1QjvVJKZ5s27fmxs7BTRHAsCJ1ffyRS5jttn1v3v6OJOdEemA9K9XSXormW3WVR_g6NfWD6Hc99H7dnDWAXJIrMicmJJ35xOQE_OPncQW7X055FkbiNoKapnJApFq4fiRAgkRxMMwPxFhlrY-wmMVw7wHAgjg8wTmLbMm5nChBeMXSNqOa5G1kzBfM-7rm5UV4puo21rQ3TwuOh07eCshlbr9cci8Bg34GCulcTA'
  },

  // Ahmedabad (3)
  {
    id: 'hosp-ahd-zydus',
    displayName: 'Zydus Hospital, Thaltej',
    formattedAddress: 'Zydus Hospital Road, Near Sola Bridge, Thaltej, Ahmedabad, Gujarat 380054',
    latitude: 23.0575,
    longitude: 72.5152,
    rating: 4.6,
    city: 'Ahmedabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=23.0575,72.5152',
    facilityCode: 'IN-AMD-01',
    accreditation: 'NABH & NABL Accredited',
    beds: 550,
    exteriorImageUrl: '/api/places/photos/AV-0GLfipkstW9LKNkG0SbDBbDXua0e6sXKsOxeuNKKtP0fYKJoUn3X6LjlhoyE6hAa6y8hMMdwI4B2XcK0OYlNX2DZVlAC_zi_tZq-8lf9nhB9VGd8FZPDFGtZiFw0hYhaCz-n9Rl-PWRCH_etJfhRFygsI1ggBCE0_5EraCtKtZYhvSTiNlQ8dYwHxpg1tIC2Wvsmt86ApYpIq0PmP0VmwIxrzWxSUHu6EKraErHzi2pLEP84H9CUAuwq7bC43qOjgmGzyE7Xbulo5slpQPzvnj3E8Rigi-Ia_DZAWmSbDMLMWyMuk270eT3j5QZtVG2P5dYtEbBaunC-CT4guuR5kn6FLMYrLUOIFfMwvHKj7Hs0xMIP27WXYDun5Ic3h5uGFXL8yZaRxCYSmW93qa1QQjbsSJeg'
  },
  {
    id: 'hosp-ahd-apollo',
    displayName: 'Apollo Hospitals International, Gandhinagar',
    formattedAddress: 'Plot No. 1A, Gandhinagar Highway, Bhat, Ahmedabad, Gujarat 382428',
    latitude: 23.1092,
    longitude: 72.6105,
    rating: 4.5,
    city: 'Ahmedabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=23.1092,72.6105',
    facilityCode: 'IN-AMD-02',
    accreditation: 'JCI & NABH Accredited',
    beds: 300,
    exteriorImageUrl: '/api/places/photos/AV-0GLdzk_HNMGyDCiJ84F_mJLDYuXMbBosQM5s3XfjnyICqFbQy4kSSunkB1yIaGCmh0JW56zJY8_XyfSGbYIaUqOVoZiUIZ8rPR66gTosXax1acnvaDc8f5T6PVQR1_GrmVMRhR6O9AYIjC4fx7oLnZDYvZlLSdJolYn8P4t0W_KoTu9RqmNFa4luPDoDzqpcsROnxBtZRx421Nwc0mBAUgtbk0f8aKBPQH4RBz9-UFEC79RRhrFyhIGvGMOY4xbXQ-5MPbut8ylUpbVzc96vEC6-Xm8Mr6zAGSHlwT3xfBZT5BYgyuyRSFOdEc0I6lghbkNSQJVMxDqcc2NzXn_MPL-xfeGAEQWcjiCgvsjOM2J3MUsbN90LA_pH9pnPwldIFmvcGj-YaZEHcpgvdh0cGGBdyvqmUVzkA6Z3Ve6SZmJ-g2Q'
  },
  {
    id: 'hosp-ahd-cims',
    displayName: 'Marengo CIMS Hospital, Sola',
    formattedAddress: 'Off Science City Road, Sola, Ahmedabad, Gujarat 380060',
    latitude: 23.0760,
    longitude: 72.5085,
    rating: 4.6,
    city: 'Ahmedabad',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=23.0760,72.5085',
    facilityCode: 'IN-AMD-03',
    accreditation: 'JCI & NABH Accredited',
    beds: 350,
    exteriorImageUrl: '/api/places/photos/AV-0GLfipkstW9LKNkG0SbDBbDXua0e6sXKsOxeuNKKtP0fYKJoUn3X6LjlhoyE6hAa6y8hMMdwI4B2XcK0OYlNX2DZVlAC_zi_tZq-8lf9nhB9VGd8FZPDFGtZiFw0hYhaCz-n9Rl-PWRCH_etJfhRFygsI1ggBCE0_5EraCtKtZYhvSTiNlQ8dYwHxpg1tIC2Wvsmt86ApYpIq0PmP0VmwIxrzWxSUHu6EKraErHzi2pLEP84H9CUAuwq7bC43qOjgmGzyE7Xbulo5slpQPzvnj3E8Rigi-Ia_DZAWmSbDMLMWyMuk270eT3j5QZtVG2P5dYtEbBaunC-CT4guuR5kn6FLMYrLUOIFfMwvHKj7Hs0xMIP27WXYDun5Ic3h5uGFXL8yZaRxCYSmW93qa1QQjbsSJeg'
  },

  // Jaipur (2)
  {
    id: 'hosp-jpr-fortis',
    displayName: 'Fortis Escorts Hospital, Jaipur',
    formattedAddress: 'Jawaharlal Nehru Marg, Sector 5, Malviya Nagar, Jaipur, Rajasthan 302017',
    latitude: 26.8488,
    longitude: 75.8038,
    rating: 4.5,
    city: 'Jaipur',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=26.8488,75.8038',
    facilityCode: 'IN-JAI-01',
    accreditation: 'NABH & NABL Accredited',
    beds: 245,
    exteriorImageUrl: '/api/places/photos/AV-0GLdNJicIeZJkW66uoMxHJbjurbvEj7Y0OCg1Lpo4cIsI-H6jAlBZGmNUM3PI8MXm335THxgQYtrEJGbdC0AeNd6q02DWb7vkhSHTov4FpL0aa7Xk86_O5QF39DnuEh99gXF_bxjvOI3bfRRSLHJYOnZWwb0055mIUkrumzma8dRDN95U0p3BWhxN3OLLVkxH6QjThzygF0aJD2l3QBVCswtkCfR53azzrNvMxPa7X10V4C6EC5I1q1Zn67vKLDsdLXRmUprTuq5c3gpxdGY1iShhdWBxXvcWm_lYWRJSjWKNEHj7FK9fQ3UVgIkAGvnbGgzMmAl8kxL9pri_TLdz3H6ABkYvQc36MwwjWsz6WNcBHJ4ilGs0GUIMDDUsVlZiAMerQnDPOm6GoqIs0G17UYhZRcKywEB3eVWbwr-cLTEIxg'
  },
  {
    id: 'hosp-jpr-manipal',
    displayName: 'Manipal Hospital, Vidhyadhar Nagar',
    formattedAddress: 'Sector 5, Main Sikar Road, Vidhyadhar Nagar, Jaipur, Rajasthan 302039',
    latitude: 26.9698,
    longitude: 75.7761,
    rating: 4.4,
    city: 'Jaipur',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=26.9698,75.7761',
    facilityCode: 'IN-JAI-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 225,
    exteriorImageUrl: '/api/places/photos/AV-0GLfgjox2xqsmknGc5STq0pPEeQ_69ItFiRke4TfYiBobwazI7Fyq-8myaVXJNocDii8ElKnopGmKHsLLprToxSrHzdrJUoPyP63DCMoNNgoEMtG7WXbsDkWU_WsllN-SUTx4u1rF9k33RmWpB3DmLhlCELR8Zu8ia-fAuaDuoETNCaCNldminyxezDRLlSyitFlG6BGp6H-kcxVF3G57Pl2R9QM_hKqHA43Vh9NAW4hDIaZqCE7pQ1MtsRhTgr3C7oFF0Dc2IIaalmRvXsvUlgb6J54Eztjj9o3SSLGE-vhLM5sVrEX_ofL-wnpF4SW4lc96YV2LCt-LFRquwridUbaL2GpY6k75mX6XKGQK_rMMn3qe11h91Dx-1zVQKumy1fLJZY2b4N7kO9jUe-zyasZSkVDO'
  },

  // Lucknow (2)
  {
    id: 'hosp-lko-medanta',
    displayName: 'Medanta Hospital, Lucknow',
    formattedAddress: 'Sector 2, Pocket B, Amar Shaheed Path, Golf City, Lucknow, Uttar Pradesh 226030',
    latitude: 26.7909,
    longitude: 80.9780,
    rating: 4.6,
    city: 'Lucknow',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=26.7909,80.9780',
    facilityCode: 'IN-LKO-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 1000,
    exteriorImageUrl: '/api/places/photos/AV-0GLfi8BZ5Vf4R0lRx_cjPvM4ji_DkMyxlD-dSu7xWZG7L9hc9B4n04ETdNMbWqT1e0HneDFXJZeVIFE6PWaMWm4i5XFLoJ7RJnqYIjAKEuXu1USH0qU_BLWrMmJzay2saND-CXXNSt4Qu-cRhTj_lMHU4lW6gVGYmeVBjy_Cd905YW56_MfdsnH0BuKeq7IG1V223HInVmfrPY3Voy8IfmLgYU-Fg_Q6wMcYJIIdCJvI_UN2BZ7Tev1Ku745gKu5GDL6PnH0soupWxpkbW1q7YlfRjwEyh15QBK8shW1zeFciSlBymIGm_j5TVgDnZx0lBtu4fbkVqByLvpAV3GAS21ljX5dKHXm1LxEyY3caWedDGbddT4IfdehblgQM5cztbJ_VxhFBMSYzXsTyWTWbHYNCGDZzMeU'
  },
  {
    id: 'hosp-lko-apollo',
    displayName: 'Apollomedics Super Speciality Hospital',
    formattedAddress: 'Sector B, Bargawan, LDA Colony, Kanpur Road, Lucknow, Uttar Pradesh 226012',
    latitude: 26.7915,
    longitude: 80.8953,
    rating: 4.5,
    city: 'Lucknow',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=26.7915,80.8953',
    facilityCode: 'IN-LKO-02',
    accreditation: 'JCI & NABH Accredited',
    beds: 330,
    exteriorImageUrl: '/api/places/photos/AV-0GLfi8BZ5Vf4R0lRx_cjPvM4ji_DkMyxlD-dSu7xWZG7L9hc9B4n04ETdNMbWqT1e0HneDFXJZeVIFE6PWaMWm4i5XFLoJ7RJnqYIjAKEuXu1USH0qU_BLWrMmJzay2saND-CXXNSt4Qu-cRhTj_lMHU4lW6gVGYmeVBjy_Cd905YW56_MfdsnH0BuKeq7IG1V223HInVmfrPY3Voy8IfmLgYU-Fg_Q6wMcYJIIdCJvI_UN2BZ7Tev1Ku745gKu5GDL6PnH0soupWxpkbW1q7YlfRjwEyh15QBK8shW1zeFciSlBymIGm_j5TVgDnZx0lBtu4fbkVqByLvpAV3GAS21ljX5dKHXm1LxEyY3caWedDGbddT4IfdehblgQM5cztbJ_VxhFBMSYzXsTyWTWbHYNCGDZzMeU'
  },

  // Kochi (2)
  {
    id: 'hosp-cok-aster',
    displayName: 'Aster Medcity, Kochi',
    formattedAddress: 'Kuttisahib Road, South Chittoor, Cheranalloor, Kochi, Kerala 682027',
    latitude: 10.0536,
    longitude: 76.2697,
    rating: 4.7,
    city: 'Kochi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=10.0536,76.2697',
    facilityCode: 'IN-KOC-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 670,
    exteriorImageUrl: '/api/places/photos/AV-0GLdDJojd88fj6aAqWXzIbSxYbMzyLn1TaRQS9eIOr8Mqq8MR96dIBhrtc_8xC6QCNcRfGUjDfaOB9WZGSFIIRpHJlJxciuW6olnp7svETee3l2HkS1L7eQXQDNohwii9LnrfL02m0eZJHGXNVThiK2Bo0i3hK0PF7D-0BOlvEHJLUqRSBztxGCKpEQY6CnJ_E3XzIYNEkCwLmOaCzxaddS5E-TeoJ6f0q4dze0NLXkx-2AYkYtDQMBPTKmUFvTKNRS6QU6psBg9SCGOXfNPartnemXWeyQU6iNg_axwIpHD_8KL_uG_6ZwkDrd3Z45qsWv9IAD6SeyQ8_5NugXZarHO155xsMb6T94_bFV5feULYxj4IoFj-Tot4dXZ91w75Z-TeyexozwLsdo8pMT4KxIjGj25k'
  },
  {
    id: 'hosp-cok-amrita',
    displayName: 'Amrita Institute of Medical Sciences (AIMS)',
    formattedAddress: 'AIMS Ponekkara P.O., Edappally, Kochi, Kerala 682041',
    latitude: 10.0326,
    longitude: 76.2917,
    rating: 4.6,
    city: 'Kochi',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=10.0326,76.2917',
    facilityCode: 'IN-KOC-02',
    accreditation: 'NABH & NABL Accredited',
    beds: 1300,
    exteriorImageUrl: '/api/places/photos/AV-0GLdDJojd88fj6aAqWXzIbSxYbMzyLn1TaRQS9eIOr8Mqq8MR96dIBhrtc_8xC6QCNcRfGUjDfaOB9WZGSFIIRpHJlJxciuW6olnp7svETee3l2HkS1L7eQXQDNohwii9LnrfL02m0eZJHGXNVThiK2Bo0i3hK0PF7D-0BOlvEHJLUqRSBztxGCKpEQY6CnJ_E3XzIYNEkCwLmOaCzxaddS5E-TeoJ6f0q4dze0NLXkx-2AYkYtDQMBPTKmUFvTKNRS6QU6psBg9SCGOXfNPartnemXWeyQU6iNg_axwIpHD_8KL_uG_6ZwkDrd3Z45qsWv9IAD6SeyQ8_5NugXZarHO155xsMb6T94_bFV5feULYxj4IoFj-Tot4dXZ91w75Z-TeyexozwLsdo8pMT4KxIjGj25k'
  },

  // Chandigarh / Mohali (2)
  {
    id: 'hosp-chd-fortis',
    displayName: 'Fortis Hospital, Mohali',
    formattedAddress: 'Sector 62, Phase VIII, SAS Nagar, Mohali, Punjab 160062',
    latitude: 30.7046,
    longitude: 76.7179,
    rating: 4.5,
    city: 'Mohali',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=30.7046,76.7179',
    facilityCode: 'IN-MOH-01',
    accreditation: 'JCI & NABH Accredited',
    beds: 355,
    exteriorImageUrl: '/api/places/photos/AV-0GLdNJicIeZJkW66uoMxHJbjurbvEj7Y0OCg1Lpo4cIsI-H6jAlBZGmNUM3PI8MXm335THxgQYtrEJGbdC0AeNd6q02DWb7vkhSHTov4FpL0aa7Xk86_O5QF39DnuEh99gXF_bxjvOI3bfRRSLHJYOnZWwb0055mIUkrumzma8dRDN95U0p3BWhxN3OLLVkxH6QjThzygF0aJD2l3QBVCswtkCfR53azzrNvMxPa7X10V4C6EC5I1q1Zn67vKLDsdLXRmUprTuq5c3gpxdGY1iShhdWBxXvcWm_lYWRJSjWKNEHj7FK9fQ3UVgIkAGvnbGgzMmAl8kxL9pri_TLdz3H6ABkYvQc36MwwjWsz6WNcBHJ4ilGs0GUIMDDUsVlZiAMerQnDPOm6GoqIs0G17UYhZRcKywEB3eVWbwr-cLTEIxg'
  },
  {
    id: 'hosp-chd-pgimer',
    displayName: 'Post Graduate Institute of Medical Education & Research (PGIMER)',
    formattedAddress: 'Madhya Marg, Sector 12, Chandigarh 160012',
    latitude: 30.7651,
    longitude: 76.7758,
    rating: 4.8,
    city: 'Chandigarh',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=30.7651,76.7758',
    facilityCode: 'IN-CHD-01',
    accreditation: 'National Apex Institute',
    beds: 1948,
    exteriorImageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/AIIMS_New_Delhi.jpg/800px-AIIMS_New_Delhi.jpg'
  },

  // Indore (1)
  {
    id: 'hosp-idr-medanta',
    displayName: 'Medanta Super Speciality Hospital, Indore',
    formattedAddress: 'Scheme No 54, PU4, Commercial Complex, Vijay Nagar, Indore, Madhya Pradesh 452010',
    latitude: 22.7533,
    longitude: 75.8937,
    rating: 4.5,
    city: 'Indore',
    primaryType: 'hospital',
    googleMapsUri: 'https://www.google.com/maps/search/?api=1&query=22.7533,75.8937',
    facilityCode: 'IN-IDR-01',
    accreditation: 'NABH & NABL Accredited',
    beds: 160,
    exteriorImageUrl: '/api/places/photos/AV-0GLfi8BZ5Vf4R0lRx_cjPvM4ji_DkMyxlD-dSu7xWZG7L9hc9B4n04ETdNMbWqT1e0HneDFXJZeVIFE6PWaMWm4i5XFLoJ7RJnqYIjAKEuXu1USH0qU_BLWrMmJzay2saND-CXXNSt4Qu-cRhTj_lMHU4lW6gVGYmeVBjy_Cd905YW56_MfdsnH0BuKeq7IG1V223HInVmfrPY3Voy8IfmLgYU-Fg_Q6wMcYJIIdCJvI_UN2BZ7Tev1Ku745gKu5GDL6PnH0soupWxpkbW1q7YlfRjwEyh15QBK8shW1zeFciSlBymIGm_j5TVgDnZx0lBtu4fbkVqByLvpAV3GAS21ljX5dKHXm1LxEyY3caWedDGbddT4IfdehblgQM5cztbJ_VxhFBMSYzXsTyWTWbHYNCGDZzMeU'
  }
];

/**
 * Facility metadata lookup for any place object (curated or Google Places result).
 * Matches by curated id first, then by normalised display name. Returns null when unknown.
 * `accreditation` and `beds` are intentionally null until verified against NABH/JCI directories.
 */
const normaliseFacilityName = (value = '') =>
  String(value).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export const findFacilityMeta = (place) => {
  if (!place) return null;
  const byId = CURATED_MEDICAL_FACILITIES.find((f) => f.id === place.id);
  if (byId) return byId;
  const raw = place.displayName || place.name || (typeof place === 'string' ? place : '');
  const name = normaliseFacilityName(raw);
  if (!name) return null;
  const exact = CURATED_MEDICAL_FACILITIES.find((f) => normaliseFacilityName(f.displayName) === name);
  if (exact) return exact;
  return (
    CURATED_MEDICAL_FACILITIES.find((f) => {
      const fn = normaliseFacilityName(f.displayName);
      return fn && (name.includes(fn) || fn.includes(name));
    }) || null
  );
};

export const getCuratedPlaces = (query = '', city = '') => {
  let list = CURATED_MEDICAL_FACILITIES;
  if (city && city.trim()) {
    const c = city.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.city?.toLowerCase().includes(c) ||
        p.formattedAddress?.toLowerCase().includes(c) ||
        (c === 'delhi' && (p.city === 'Delhi' || p.city === 'Gurugram'))
    );
  }
  if (query && query.trim() && !query.toLowerCase().includes('hospital')) {
    const q = query.trim().toLowerCase();
    const filtered = list.filter(
      (p) =>
        p.displayName?.toLowerCase().includes(q) ||
        p.formattedAddress?.toLowerCase().includes(q)
    );
    if (filtered.length > 0) return filtered;
  }
  return list;
};
