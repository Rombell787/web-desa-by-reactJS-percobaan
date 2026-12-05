const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const connection = require('./koneksi');

const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

/* =========================
   TEST API
========================= */
app.get('/api/hello', (req, res) => {
  res.send('Hello from MAYOR backend');
});

/* =========================
   REGISTER USER
========================= */
app.post('/api/user/register', async (req, res) => {
  const { fullName, email, nomorKK, password } = req.body;

  if (!fullName || !email || !nomorKK || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    connection.query(
      'SELECT id FROM user WHERE email = ?',
      [email],
      async (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error' });

        if (results.length > 0) {
          return res.status(400).json({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        connection.query(
          'INSERT INTO user (name, nomorKK, email, password, pekerjaan) VALUES (?, ?, ?, ?, ?)',
          [fullName, nomorKK, email, hashedPassword, 'petani'],
          (err) => {
            if (err) return res.status(500).json({ message: 'Failed to register' });
            res.status(201).json({ message: 'User registered successfully' });
          }
        );
      }
    );
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   LOGIN USER
========================= */
app.post('/api/user/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  connection.query(
    'SELECT * FROM user WHERE email = ?',
    [email],
    async (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      if (results.length === 0) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const user = results[0];
      const valid = await bcrypt.compare(password, user.password);

      if (!valid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const { password: _, ...userData } = user;
      userData.fullName = userData.name;
      delete userData.name;

      res.json(userData);
    }
  );
});

/* =========================
   UPDATE USER
========================= */
app.put('/api/user/update', async (req, res) => {
  const { id, fullName, email, nomorKK, password } = req.body;

  if (!id || !fullName || !email || !nomorKK) {
    return res.status(400).json({ message: 'Required fields missing' });
  }

  try {
    let query = 'UPDATE user SET name = ?, email = ?, nomorKK = ? WHERE id = ?';
    let params = [fullName, email, nomorKK, id];

    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      query = 'UPDATE user SET name = ?, email = ?, nomorKK = ?, password = ? WHERE id = ?';
      params = [fullName, email, nomorKK, hashed, id];
    }

    connection.query(query, params, (err, result) => {
      if (err) return res.status(500).json({ message: 'Failed to update user' });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.json({ message: 'User updated successfully' });
    });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

/* =========================
   PERMINTAAN AKTIF
========================= */
app.get('/api/permintaan/aktif', (req, res) => {
  connection.query(
    'SELECT * FROM permintaan WHERE batas_akhir > NOW()',
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json(results);
    }
  );
});

/* =========================
   SELESAIKAN PERMINTAAN
========================= */
app.post('/api/permintaan/selesai/:id', (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;

  connection.query(
    'SELECT * FROM permintaan WHERE id = ?',
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      if (results.length === 0) {
        return res.status(404).json({ message: 'Permintaan not found' });
      }

      const p = results[0];

      connection.query(
        'UPDATE produk SET jumlah = jumlah - ? WHERE kategori = ? AND jumlah >= ?',
        [p.jumlah, p.kategori, p.jumlah],
        (err, result) => {
          if (err || result.affectedRows === 0) {
            return res.status(400).json({ message: 'Produk tidak cukup' });
          }

          connection.query(
            'INSERT INTO penjualan (produk, kategori, jumlah, harga, tanggal, id_user) VALUES (?, ?, ?, ?, NOW(), ?)',
            [p.produk, p.kategori, p.jumlah, p.harga, userId],
            (err) => {
              if (err) return res.status(500).json({ message: 'Insert penjualan gagal' });

              connection.query(
                'DELETE FROM permintaan WHERE id = ?',
                [id],
                (err) => {
                  if (err) return res.status(500).json({ message: 'Failed delete permintaan' });
                  res.json({ message: 'Permintaan selesai' });
                }
              );
            }
          );
        }
      );
    }
  );
});

/* =========================
   CRUD PRODUK
========================= */
app.post('/api/produk', (req, res) => {
  const { barang, kategori, jumlah } = req.body;

  connection.query(
    'INSERT INTO produk (barang, kategori, jumlah) VALUES (?, ?, ?)',
    [barang, kategori, jumlah],
    (err) => {
      if (err) return res.status(500).json({ message: 'Failed add produk' });
      res.status(201).json({ message: 'Produk added' });
    }
  );
});

app.put('/api/produk/:barang', (req, res) => {
  const { barang } = req.params;
  const { kategori, jumlah } = req.body;

  connection.query(
    'UPDATE produk SET kategori = ?, jumlah = ? WHERE barang = ?',
    [kategori, jumlah, barang],
    (err) => {
      if (err) return res.status(500).json({ message: 'Failed update produk' });
      res.json({ message: 'Produk updated' });
    }
  );
});

app.delete('/api/produk/:barang', (req, res) => {
  connection.query(
    'DELETE FROM produk WHERE barang = ?',
    [req.params.barang],
    (err) => {
      if (err) return res.status(500).json({ message: 'Failed delete produk' });
      res.json({ message: 'Produk deleted' });
    }
  );
});

/* =========================
   PENJUALAN
========================= */
app.get('/api/penjualan', (req, res) => {
  connection.query(
    'SELECT * FROM penjualan ORDER BY tanggal DESC',
    (err, results) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json(results);
    }
  );
});

/* =========================
   START SERVER
========================= */
app.listen(PORT, () => {
  console.log(`MAYOR backend running at http://localhost:${PORT}`);
});
