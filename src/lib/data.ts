export type Note = {
  id: number;
  title: string;
  body: string;
  archived: boolean;
  createdAt: string;
};

export const getInitialData = (): Note[] => ([
  {
    id: 1,
    title: "Babel",
    body: "Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+ menjadi sintaks yang didukung oleh JavaScript engine versi lama. Babel sering dipakai ketika kita menggunakan sintaks terbaru termasuk sintaks JSX.",
    createdAt: "2022-04-14T04:27:34.572Z",
    archived: false,
  },
  {
    id: 2,
    title: "Functional Component",
    body: "Functional component merupakan React component yang dibuat menggunakan fungsi JavaScript. Agar bisa memiliki feature seperti React component Class, kita harus menggunakan React Hook.",
    createdAt: "2022-04-14T04:27:34.572Z",
    archived: false,
  },
  {
    id: 3,
    title: "Modularization",
    body: "Dalam konteks pemrograman JavaScript, modularization merupakan proses memecah kode program yang besar menjadi module-module kecil.",
    createdAt: "2022-04-14T04:27:34.572Z",
    archived: false,
  },
  {
    id: 4,
    title: "Lifecycle",
    body: "Dalam konteks React component, lifecycle merupakan kumpulan method yang menjadi siklus hidup mulai dari component dibuat (constructor), dicetak (render), pasca-cetak (componentDidMount), dan sebagainya. ",
    createdAt: "2022-04-14T04:27:34.572Z",
    archived: false,
  },
  {
    id: 5,
    title: "ESM",
    body: "ESM (ECMAScript Module) merupakan format module standar JavaScript.",
    createdAt: "2022-04-14T04:27:34.572Z",
    archived: true,
  },
  {
    id: 6,
    title: "JSX",
    body: "JSX merupakan ekstensi sintaks JavaScript yang direkomendasikan oleh React untuk mendeskripsikan anatomi UI.",
    createdAt: "2022-04-14T04:27:34.572Z",
    archived: true,
  },
]);

export const showFormattedDate = (date: string) => {
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(date).toLocaleDateString('id-ID', options);
};
