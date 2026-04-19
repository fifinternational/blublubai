# DNS SETUP GUIDE - blublubai.com

## Langkah 1: Login ke Domain Registrar
1. Buka website tempat Anda membeli domain blublubai.com
2. Login dengan email dan password Anda

## Langkah 2: Cari Menu DNS
Biasanya ada di:
- GoDaddy: DNS Management
- Namecheap: Advanced DNS
- Google Domains: DNS
- RumahWeb: Pengelolaan DNS
- Niagahoster: Kelola DNS

## Langkah 3: Tambahkan 2 DNS Records

### Record A:
- Type: A
- Host/Name: @ (atau blublubai.com)
- Value: 199.36.158.100
- TTL: 3600 (1 jam)

### Record TXT:
- Type: TXT
- Host/Name: @ (atau blublubai.com)
- Value: hosting-site=atlana-25c27
- TTL: 3600 (1 jam)

## Langkah 4: Save
- Klik tombol "Save" atau "Update DNS"
- Tunggu 5-30 menit

## Langkah 5: Verify di Firebase
1. Kembali ke Firebase Console
2. Hosting -> blublubai.com
3. Klik tombol "Verify"

## Hasil:
- Status berubah: "Needs setup" -> "Connected"
- Website live: https://blublubai.com
