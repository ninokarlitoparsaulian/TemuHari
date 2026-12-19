-- AlterTable: acara adat (opsional, boleh kosong)
ALTER TABLE "Invitation" ADD COLUMN "adatTitle" TEXT,
ADD COLUMN "adatEventAt" TEXT,
ADD COLUMN "adatVenue" TEXT,
ADD COLUMN "adatNote" TEXT;
