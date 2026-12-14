import { useState, type ReactNode } from "react";

type Page = "Data Obat" | "Transaksi" | "Resep" | "Kedaluwarsa" | "Laporan";

const pages: Page[] = ["Data Obat", "Transaksi", "Resep", "Kedaluwarsa", "Laporan"];

function Field({
  label,
  value,
  className = "",
  type = "text",
}: {
  label: string;
  value?: string;
  className?: string;
  type?: string;
}) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      <input type={type} defaultValue={value} />
    </label>
  );
}

function Table({
  headers,
  rows,
  className = "",
}: {
  headers: string[];
  rows: string[][];
  className?: string;
}) {
  return (
    <table className={className}>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Button({
  children,
  secondary = false,
  onClick,
  className = "",
}: {
  children: ReactNode;
  secondary?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      className={`button ${secondary ? "button-secondary" : ""} ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="screen">
      <Header title="Login" />
      <form
        className="login-form"
        onSubmit={(event) => {
          event.preventDefault();
          onLogin();
        }}
      >
        <Field label="ID Karyawan" value="KSR001" />
        <Field label="Password" value="password" type="password" />
        <button className="button login-button" type="submit">
          Masuk
        </button>
      </form>
    </div>
  );
}

function Header({ title }: { title: string }) {
  return <header className="header">SIM-Apotek&nbsp; | &nbsp;{title}</header>;
}

function Layout({
  page,
  setPage,
  onLogout,
  children,
}: {
  page: Page;
  setPage: (page: Page) => void;
  onLogout: () => void;
  children: ReactNode;
}) {
  return (
    <div className="screen">
      <Header title={page} />
      <div className="body-layout">
        <aside className="sidebar">
          {pages.map((item) => (
            <button
              className={item === page ? "nav-button active" : "nav-button"}
              key={item}
              onClick={() => setPage(item)}
              type="button"
            >
              {item}
            </button>
          ))}
          <button className="nav-button" onClick={onLogout} type="button">
            Logout
          </button>
        </aside>
        <main className={`content content-${page.toLowerCase().replace(" ", "-")}`}>
          {children}
        </main>
      </div>
    </div>
  );
}

function DataObat() {
  return (
    <>
      <div className="medicine-filters">
        <Field label="Cari nama / barcode" value="Paracetamol" />
        <label className="field">
          <span>Kategori</span>
          <select defaultValue="Semua">
            <option>Semua</option>
            <option>Analgesik</option>
            <option>Antibiotik</option>
          </select>
        </label>
        <Button>Scan Barcode</Button>
      </div>
      <Table
        className="medicine-table"
        headers={["Nama Obat", "Kategori", "Harga", "Stok", "Expired"]}
        rows={[
          ["Paracetamol", "Analgesik", "5.000", "120", "08/2027"],
          ["Amoxicillin", "Antibiotik", "12.000", "45", "02/2027"],
        ]}
      />
    </>
  );
}

function Receipt({ onClose }: { onClose: () => void }) {
  return (
    <div className="receipt-backdrop" onClick={onClose}>
      <div className="receipt" onClick={(event) => event.stopPropagation()}>
        <div className="receipt-title">APOTEK SEHAT</div>
        <div>No: TRX-0001&nbsp;&nbsp; 14/12/2026</div>
        <div>Kasir: KSR001</div>
        <div>------------------------------</div>
        <div>Paracetamol&nbsp; 2 x 5.000&nbsp; 10.000</div>
        <div>Amoxicillin&nbsp; 1 x 12.000&nbsp;12.000</div>
        <div>------------------------------</div>
        <div>Total&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;22.000</div>
        <div>Bayar&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;50.000</div>
        <div>Kembali&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;28.000</div>
        <div>------------------------------</div>
        <div className="receipt-title">Terima kasih</div>
      </div>
    </div>
  );
}

function Transaksi() {
  const [showReceipt, setShowReceipt] = useState(false);
  return (
    <>
      <div className="transaction-entry">
        <Field label="Scan barcode / cari obat" />
        <Field label="Jumlah" value="1" />
        <Button>Tambah</Button>
      </div>
      <Table
        className="transaction-table"
        headers={["Obat", "Harga", "Jumlah", "Subtotal", "Aksi"]}
        rows={[
          ["Paracetamol", "5.000", "2", "10.000", "Hapus"],
          ["Amoxicillin", "12.000", "1", "12.000", "Hapus"],
        ]}
      />
      <Field className="prescription-number" label="No. Resep (jika ada)" value="R-0012" />
      <div className="payment-panel">
        <strong>Total: Rp22.000</strong>
        <Field label="Bayar" value="50.000" />
        <strong>Kembali: Rp28.000</strong>
        <Button onClick={() => setShowReceipt(true)}>Simpan &amp; Cetak Struk</Button>
      </div>
      {showReceipt && <Receipt onClose={() => setShowReceipt(false)} />}
    </>
  );
}

function Resep() {
  return (
    <>
      <div className="prescription-form">
        <Field label="No. Resep" value="R-0012" />
        <Field label="Nama Pasien" value="Budi" />
        <Field label="Nama Dokter" value="dr. Sari" />
        <Field label="Tanggal Resep" value="14/12/2026" />
        <Field className="dose-field" label="Dosis dan aturan pakai" value="Amoxicillin 500 mg, 3 x sehari" />
      </div>
      <div className="prescription-actions">
        <Button>Validasi</Button>
        <Button secondary>Tolak</Button>
      </div>
      <Table
        className="prescription-table"
        headers={["No. Resep", "Pasien", "Status"]}
        rows={[["R-0012", "Budi", "Menunggu"]]}
      />
    </>
  );
}

function Kedaluwarsa() {
  return (
    <>
      <div className="warning">Peringatan: 2 batch akan kedaluwarsa dalam 3 bulan</div>
      <Table
        className="expiry-table"
        headers={["Obat", "Batch", "Expired", "Stok", "Sisa Hari"]}
        rows={[
          ["Sirup Batuk", "B-021", "10/01/2027", "12", "27"],
          ["Vitamin C", "B-007", "20/02/2027", "30", "68"],
        ]}
      />
    </>
  );
}

function Laporan() {
  return (
    <>
      <div className="report-filters">
        <Field label="Dari" value="01/12/2026" />
        <Field label="Sampai" value="14/12/2026" />
        <Button>Tampilkan</Button>
        <Button onClick={() => window.print()}>Cetak</Button>
      </div>
      <strong className="summary">Obat terjual: 320&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Pendapatan: Rp4.250.000</strong>
      <Table
        className="report-table"
        headers={["Tanggal", "Transaksi", "Obat Terjual", "Pendapatan"]}
        rows={[
          ["13/12/2026", "25", "61", "820.000"],
          ["14/12/2026", "31", "74", "990.000"],
        ]}
      />
      <strong className="best-title">Obat Terlaris</strong>
      <Table
        className="best-table"
        headers={["Peringkat", "Obat", "Terjual"]}
        rows={[
          ["1", "Paracetamol", "90"],
          ["2", "Vitamin C", "64"],
        ]}
      />
    </>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState<Page>("Data Obat");

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  const content = {
    "Data Obat": <DataObat />,
    Transaksi: <Transaksi />,
    Resep: <Resep />,
    Kedaluwarsa: <Kedaluwarsa />,
    Laporan: <Laporan />,
  }[page];

  return (
    <Layout page={page} setPage={setPage} onLogout={() => setLoggedIn(false)}>
      {content}
    </Layout>
  );
}
