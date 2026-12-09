
"use client";

import { useState } from "react";

export default function FormKontak() {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [nomor, setNomor] = useState("");
    const [keperluan, setKeperluan] = useState("");
    const [pesan, setPesan] = useState("");
    const [error, setError] = useState({});

    const kelasInput =
        "mt-1 w-full rounded-lg border border-gray-300 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-800 dark:text-gray-100 outline-none focus:birder-utama dark:border-sky-200 focus:ring-1 focus:ring-utama";

    function kirim(e) {
        e.preventDefault();

        const errorBaru = {};

        if (!nama.trim()) {
            errorBaru.nama = "Nama wajib diisi.";
        }

        if (!email.trim()) {
            errorBaru.email = "Email harus diisi.";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errorBaru.email = "Format email tidak valid.";
        }

        setError(errorBaru);

        if (Object.keys(errorBaru).length === 0) {
            alert("Form berhasil divalidasi!");

            setNama("");
            setEmail("");
            setNomor("");
            setKeperluan("");
            setPesan("");
        }
    }

    return (
        <form onSubmit={kirim} noValidate className="space-y-4">

            {/* Nama Lengkap */}
            <div>
                <label htmlFor="nama" className="block text-sm font-semibold text-gray-800 dark:text-gray-100">
                    Nama lengkap
                </label>

                <input
                    type="text"
                    id="nama"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className={kelasInput}
                />

                {error.nama && (
                    <p className="mt-1 text-xs text-aksen dark:text-red-300">
                        {error.nama}
                    </p>
                )}
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-800 dark:text-gray-100">
                    Email
                </label>

                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@gmail.com"
                    className={kelasInput}
                />

                {error.email && (
                    <p className="mt-1 text-xs text-aksen dark:text-red-300">
                        {error.email}
                    </p>
                )}
            </div>

            {/* Nomor HP */}
            <div>
                <label htmlFor="nomor" className="block text-sm font-semibold text-gray-800 dark:text-gray-100">
                    Nomor HP
                </label>

                <input
                    type="tel"
                    id="nomor"
                    value={nomor}
                    onChange={(e) => setNomor(e.target.value)}
                    placeholder="081234567890"
                    className={kelasInput}
                />
            </div>

            {/* Keperluan */}
            <div>
                <label htmlFor="keperluan" className="block text-sm font-semibold text-gray-800 dark:text-gray-100">
                    Keperluan
                </label>

                <select
                    id="keperluan"
                    value={keperluan}
                    onChange={(e) => setKeperluan(e.target.value)}
                    className={kelasInput}
                >
                    <option value="">-- Pilih keperluan --</option>
                    <option value="Pertanyaan">Pertanyaan</option>
                    <option value="Kerja Sama">Kerja Sama</option>
                    <option value="Penawaran">Penawaran</option>
                    <option value="Lainnya">Lainnya</option>
                </select>
            </div>

            {/* Pesan */}
            <div>
                <label htmlFor="pesan" className="block text-sm font-semibold text-gray-800 dark:text-gray-100">
                    Pesan
                </label>

                <textarea
                    id="pesan"
                    rows="4"
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    placeholder="Tulis pesanmu di sini"
                    className={kelasInput}
                />
            </div>

            {/* Tombol */}
            <button
                type="submit"
                className="rounded-lg bg-aksen px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
                Kirim Pesan
            </button>

            <p className="text-xs text-gray-500">
                Pastikan data yang kamu masukkan sudah benar.
            </p>

        </form>
    );
}
