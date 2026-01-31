# 1. Implementasi Enkapsulasi: Menggunakan double underscore (__) untuk atribut privat

class Person:
    """Class Dasar (Parent) untuk semua individu (Mahasiswa, Dosen, Staf).
    Mengimplementasikan ENKAPSULASI.
    """
    def __init__(self, nama, umur):
        # Atribut "privat" dilindungi dengan '__'
        self.__nama = nama  
        self.__umur = umur

    # Getter (Akses data)
    def get_nama(self):
        return self.__nama

    def get_umur(self):
        return self.__umur

    # Setter (Mengubah data dengan validasi, contoh sederhana)
    def set_umur(self, umur_baru):
        if umur_baru > 0:
            self.__umur = umur_baru
            print(f"Umur {self.__nama} berhasil diupdate menjadi {umur_baru}.")
        else:
            print("Error: Umur harus lebih dari nol.")

    def display_info(self):
        """Method umum untuk menampilkan informasi dasar."""
        return f"Nama: {self.__nama}, Umur: {self.__umur} tahun"


# 2. Implementasi Inheritance (Pewarisan): Class Mahasiswa mewarisi Person

class Mahasiswa(Person):
    """Class Child yang mewarisi Person. Menambahkan atribut khusus Mahasiswa."""
    def __init__(self, nama, umur, nim, jurusan):
        # Memanggil konstruktor Parent (Person)
        super().__init__(nama, umur)
        self.__nim = nim  # Atribut privat khusus Mahasiswa
        self.__jurusan = jurusan
        self.__sks_lulus = 0 # Enkapsulasi: SKL hanya diubah lewat method daftar_lulus

    def get_nim(self):
        return self.__nim

    def daftar_lulus(self, sks_diambil):
        """Method untuk menambah SKS yang telah diselesaikan (Mutator/Setter)."""
        self.__sks_lulus += sks_diambil
        print(f"SKS {self.get_nama()} di {self.__jurusan} bertambah {sks_diambil} SKS.")

    def display_info(self):
        """Override method Parent dan menambahkan detail Mahasiswa."""
        parent_info = super().display_info()
        return f"[Mahasiswa] {parent_info}, NIM: {self.__nim}, Jurusan: {self.__jurusan}, Total SKS Lulus: {self.__sks_lulus}"


# 3. Implementasi Inheritance (Pewarisan): Class Dosen mewarisi Person

class Dosen(Person):
    """Class Child yang mewarisi Person. Menambahkan atribut khusus Dosen."""
    def __init__(self, nama, umur, nip, bidang_keahlian):
        # Memanggil konstruktor Parent (Person)
        super().__init__(nama, umur)
        self.__nip = nip # Atribut privat khusus Dosen
        self.__bidang = bidang_keahlian
        self.__mengajar_kelas = [] # Daftar kelas yang diajar

    def tambah_kelas_ajar(self, nama_kelas):
        """Method untuk menambah daftar kelas yang diajar."""
        self.__mengajar_kelas.append(nama_kelas)
        print(f"Kelas '{nama_kelas}' ditambahkan ke jadwal {self.get_nama()}.")

    def display_info(self):
        """Override method Parent dan menambahkan detail Dosen."""
        parent_info = super().display_info()
        kelas_str = ", ".join(self.__mengajar_kelas) if self.__mengajar_kelas else "Belum ada"
        return f"[Dosen] {parent_info}, NIP: {self.__nip}, Bidang: {self.__bidang}, Mengajar: {kelas_str}"


# ----------------------------------------
# PENGGUNAAN (Implementasi Objek)
# ----------------------------------------

# Membuat Objek dari Class Turunan (Mahasiswa dan Dosen)
mhs1 = Mahasiswa("Budi Santoso", 20, "190501", "Teknik Informatika")
dosen1 = Dosen("Dr. Annisa Dewi", 45, "1019987", "Machine Learning")

print("--- Informasi Awal ---")
print(mhs1.display_info())
print(dosen1.display_info())

# --- Demonstrasi ENKAPSULASI ---

print("\n--- Operasi Akademik (Menggunakan Mutator/Setter) ---")

# 1. Dosen menambah kelas (Mengubah state privat __mengajar_kelas)
dosen1.tambah_kelas_ajar("Algoritma")
dosen1.tambah_kelas_ajar("Struktur Data")

# 2. Mahasiswa mendaftarkan SKS yang lulus (Mengubah state privat __sks_lulus)
mhs1.daftar_lulus(20)
mhs1.daftar_lulus(24)

# 3. Mengubah umur (Menggunakan setter pada Parent Class)
dosen1.set_umur(46)
dosen1.set_umur(-5) # Coba input tidak valid

# --- Informasi Akhir ---

print("\n--- Status Terbaru ---")
print(mhs1.display_info())
print(dosen1.display_info())