const projects = [
  {
    number: "01",
    slug: "flutter-vs-react-native",
    name: "Flutter vs React Native",
    type: "Situs informasi",
    image: "/projects/flutter-react-native-app.png",
    description:
      "Situs informasi yang membahas perbedaan, kelebihan, dan kekurangan Flutter serta React Native, lengkap dengan perbandingan fitur dan rekomendasi.",
    contribution:
      "Menyusun perbandingan fitur, kelebihan, dan kekurangan Flutter serta React Native, lalu merangkumnya menjadi rekomendasi.",
    details: [
      "Proyek ini menyajikan pembahasan terstruktur mengenai Flutter dan React Native. Pembaca dapat melihat perbedaan pendekatan kedua framework, memahami kelebihan serta keterbatasannya, dan membandingkan fitur yang dibahas.",
      "Informasi perbandingan tersebut dilengkapi rekomendasi sebagai bahan pertimbangan bagi pembaca yang sedang mempelajari atau memilih framework untuk pengembangan aplikasi. Fokus proyek ini adalah membantu topik teknis terasa lebih mudah dipahami melalui satu situs informasi.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    tag: "Perbandingan kerangka kerja",
  },
  {
    number: "02",
    slug: "ruang-laporan-fakultas",
    name: "Ruang Laporan Fakultas",
    type: "Dashboard pelaporan",
    image: "/projects/aplikasi-laporan.png",
    description:
      "Antarmuka dashboard untuk membantu admin fakultas dan tim akreditasi mencatat kegiatan, mengelola bukti dokumen, serta memantau kelengkapan data.",
    contribution:
      "Membuat antarmuka dashboard untuk pencatatan kegiatan, pengelolaan bukti dokumen, dan pemantauan kelengkapan data.",
    details: [
      "Proyek ini berfokus pada antarmuka dashboard untuk mendukung kebutuhan pelaporan fakultas. Admin dan tim akreditasi dapat menggunakan sistem untuk mencatat kegiatan, mengelola bukti dokumen, serta melihat kelengkapan data yang perlu diperhatikan.",
      "Dengan kebutuhan pencatatan dan dokumen yang ditampilkan dalam satu ruang kerja, dashboard ini dirancang untuk membantu proses pemantauan laporan menjadi lebih teratur. Cakupan proyek berpusat pada alur pengelolaan kegiatan, bukti, dan kelengkapan data.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js"],
    tag: "Pelaporan fakultas",
  },
  {
    number: "03",
    slug: "siakad-mobile",
    name: "SIAKAD Mobile",
    type: "Sistem akademik",
    image: "/projects/mobile-laravel.png",
    description:
      "Sistem informasi akademik berbasis Laravel untuk mahasiswa dan dosen, mencakup layanan jadwal, nilai, KRS, absensi, dan kebutuhan kampus.",
    contribution:
      "Mengerjakan fitur mahasiswa dan dosen untuk layanan jadwal, nilai, KRS, dan absensi.",
    details: [
      "SIAKAD Mobile merupakan proyek sistem informasi akademik berbasis Laravel yang ditujukan untuk mahasiswa dan dosen. Cakupan layanan yang dijelaskan meliputi jadwal, nilai, KRS, dan absensi, serta kebutuhan akademik kampus lainnya.",
      "Proyek ini mengeksplorasi penyediaan berbagai kebutuhan akademik melalui sebuah sistem informasi. Fokus pengerjaannya adalah layanan akademik berbasis web dengan dukungan teknologi Laravel, PHP, MySQL, dan Vite.",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Vite"],
    tag: "Aplikasi Laravel",
  },
] as const;

export default projects;
