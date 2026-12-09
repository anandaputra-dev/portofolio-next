import FormKontak from "@/components/FormKontak";

export default function Kontak() {
    return (
        <main className="min-h-screen bg-latar dark:bg-gray-900 px-4 py-10">
            <div className="mx-auto max-w-5xl">

                {/* Judul halaman */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-utama dark:text-
sky-200">
                        Hubungi Saya
                    </h1>

                    <p className="mt-1 text-sm text-gray-600 dark:text-
gray-400">
                        Punya pertanyaan atau ingin bekerja sama?
                        Isi form berikut.
                    </p>
                </div>

                {/* Kolom kontak */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                    {/* Formulir */}
                    <section className="rounded-xl border border-gray-200 bg-white dark:bg-gray-800 p-6 shadow-sm md:col-span-2">
                        <FormKontak />
                    </section>

                    {/* Informasi kontak */}
                    <aside className="h-fit rounded-xl border border-gray-200 bg-white dark:bg-gray-800 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-utama dark:text-
sky-200">
                            Temukan Saya di
                        </h2>

                        <div className="mt-4 space-y-4">
                            <div>
                                <h3 className="font-semibold text-aksen dark:text-
red-300">
                                    GitHub
                                </h3>
                                <a
                                    href="https://github.com/username"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-gray-600 dark:text-
gray-400 hover:text-aksen dark:text-
red-300"
                                >
                                    GitHub Saya
                                </a>
                            </div>

                            <div>
                                <h3 className="font-semibold text-aksen dark:text-
red-300">
                                    Email
                                </h3>
                                <a
                                    href="mailto:email@gmail.com"
                                    className="text-sm text-gray-600 dark:text-
gray-400 hover:text-aksen dark:text-
red-300"
                                >
                                    email@gmail.com
                                </a>
                            </div>
                        </div>
                    </aside>

                </div>
            </div>
        </main>
    );
}