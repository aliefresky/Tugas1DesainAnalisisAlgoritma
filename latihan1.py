# =========================
# DATA MODUL SATELIT
# =========================
modul = [
    ("Sensor CO2", 2, 8),
    ("Sensor Metana", 3, 12),
    ("Kamera Termal", 4, 18),
    ("Spektrometer UV", 5, 22),
    ("Radar Awan", 7, 30),
    ("Modul AI Analitik", 6, 28),
    ("Antena Deep Space", 9, 40),
    ("Sensor Ozon", 3, 14),
    ("Kompresor Data", 4, 20),
    ("Panel Kontrol Redundan", 5, 24)
]

kapasitas = 20
n = len(modul)

# =========================
# MEMBUAT TABEL DP
# =========================
dp = [[0 for _ in range(kapasitas + 1)] for _ in range(n + 1)]

# =========================
# PROSES DYNAMIC PROGRAMMING
# =========================
for i in range(1, n + 1):
    nama, energi, nilai = modul[i - 1]
    for w in range(kapasitas + 1):
        if energi <= w:
            dp[i][w] = max(dp[i - 1][w],
                           dp[i - 1][w - energi] + nilai)
        else:
            dp[i][w] = dp[i - 1][w]

# =========================
# MENENTUKAN ITEM TERPILIH
# =========================
w = kapasitas
item_terpilih = []

for i in range(n, 0, -1):
    if dp[i][w] != dp[i - 1][w]:
        item_terpilih.append(modul[i - 1])
        w -= modul[i - 1][1]

item_terpilih.reverse()

# =========================
# OUTPUT HASIL (RAPI)
# =========================
print("=" * 50)
print("HASIL OPTIMASI PEMILIHAN MODUL SATELIT")
print("=" * 50)
print(f"Kapasitas Energi Maksimum : {kapasitas} unit\n")

print("{:<3} {:<25} {:<10} {:<10}".format(
    "No", "Nama Modul", "Energi", "Nilai"
))
print("-" * 50)

total_energi = 0
total_nilai = 0

for i, item in enumerate(item_terpilih, start=1):
    print("{:<3} {:<25} {:<10} {:<10}".format(
        i, item[0], item[1], item[2]
    ))
    total_energi += item[1]
    total_nilai += item[2]

print("-" * 50)
print(f"Total Energi Digunakan : {total_energi} unit")
print(f"Total Nilai Ilmiah    : {total_nilai}")
print("=" * 50)