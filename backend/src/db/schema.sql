-- Cutivo — Phase 1 (MVP) SQL Server (T-SQL) schema

IF OBJECT_ID('users', 'U') IS NULL
CREATE TABLE users (
  user_id         INT IDENTITY(1,1) PRIMARY KEY,
  name            NVARCHAR(255) NOT NULL,
  email           NVARCHAR(255) NOT NULL UNIQUE,
  phone           NVARCHAR(20),
  password_hash   NVARCHAR(255) NOT NULL,
  role            NVARCHAR(20) NOT NULL DEFAULT 'customer'
                    CHECK (role IN ('customer', 'vendor', 'admin')),
  address         NVARCHAR(MAX),
  city            NVARCHAR(100),
  profile_photo_url NVARCHAR(MAX),
  is_verified     BIT NOT NULL DEFAULT 0,
  is_active       BIT NOT NULL DEFAULT 1,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF OBJECT_ID('salons', 'U') IS NULL
CREATE TABLE salons (
  salon_id        INT IDENTITY(1,1) PRIMARY KEY,
  owner_id        INT NOT NULL REFERENCES users(user_id),
  name            NVARCHAR(255) NOT NULL,
  description     NVARCHAR(MAX),
  address         NVARCHAR(MAX),
  city            NVARCHAR(100),
  state           NVARCHAR(100),
  pincode         NVARCHAR(20),
  latitude        DECIMAL(9,6),
  longitude       DECIMAL(9,6),
  phone           NVARCHAR(20),
  email           NVARCHAR(255),
  license_number  NVARCHAR(100),
  gstin           NVARCHAR(50),
  profile_photo_url NVARCHAR(MAX),
  banner_photo_url  NVARCHAR(MAX),
  average_rating  DECIMAL(2,1) NOT NULL DEFAULT 0,
  review_count    INT NOT NULL DEFAULT 0,
  is_verified     BIT NOT NULL DEFAULT 0,
  is_active       BIT NOT NULL DEFAULT 1,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'idx_salons_city')
CREATE INDEX idx_salons_city ON salons(city);

IF OBJECT_ID('services', 'U') IS NULL
CREATE TABLE services (
  service_id      INT IDENTITY(1,1) PRIMARY KEY,
  salon_id        INT NOT NULL REFERENCES salons(salon_id),
  category        NVARCHAR(100),
  name            NVARCHAR(255) NOT NULL,
  description     NVARCHAR(MAX),
  duration        INT NOT NULL,             -- minutes
  price           DECIMAL(10,2) NOT NULL,
  discount_percentage DECIMAL(5,2) DEFAULT 0,
  service_image_url NVARCHAR(MAX),
  is_active       BIT NOT NULL DEFAULT 1,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF OBJECT_ID('staff', 'U') IS NULL
CREATE TABLE staff (
  staff_id        INT IDENTITY(1,1) PRIMARY KEY,
  salon_id        INT NOT NULL REFERENCES salons(salon_id),
  name            NVARCHAR(255) NOT NULL,
  phone           NVARCHAR(20),
  email           NVARCHAR(255),
  specializations NVARCHAR(MAX) DEFAULT '[]',   -- JSON array as text
  experience_years INT DEFAULT 0,
  profile_photo_url NVARCHAR(MAX),
  is_active       BIT NOT NULL DEFAULT 1,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF OBJECT_ID('stations', 'U') IS NULL
CREATE TABLE stations (
  station_id      INT IDENTITY(1,1) PRIMARY KEY,
  salon_id        INT NOT NULL REFERENCES salons(salon_id),
  station_number  NVARCHAR(50),
  station_name    NVARCHAR(100),
  station_type    NVARCHAR(50),
  is_available    BIT NOT NULL DEFAULT 1,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF OBJECT_ID('bookings', 'U') IS NULL
CREATE TABLE bookings (
  booking_id      INT IDENTITY(1,1) PRIMARY KEY,
  customer_id     INT NOT NULL REFERENCES users(user_id),
  salon_id        INT NOT NULL REFERENCES salons(salon_id),
  service_id      INT NOT NULL REFERENCES services(service_id),
  staff_id        INT REFERENCES staff(staff_id),
  station_id      INT REFERENCES stations(station_id),
  booking_date    DATE NOT NULL,
  booking_time    TIME NOT NULL,
  amount          DECIMAL(10,2) NOT NULL DEFAULT 0,
  discount_applied DECIMAL(10,2) NOT NULL DEFAULT 0,
  status          NVARCHAR(20) NOT NULL DEFAULT 'confirmed'
                    CHECK (status IN ('confirmed', 'completed', 'cancelled', 'no_show')),
  customer_notes  NVARCHAR(MAX),
  cancellation_reason NVARCHAR(MAX),
  cancellation_date   DATETIME2,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'idx_bookings_customer')
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'idx_bookings_salon')
CREATE INDEX idx_bookings_salon ON bookings(salon_id);

IF OBJECT_ID('payments', 'U') IS NULL
CREATE TABLE payments (
  payment_id      INT IDENTITY(1,1) PRIMARY KEY,
  booking_id      INT NOT NULL REFERENCES bookings(booking_id),
  amount          DECIMAL(10,2) NOT NULL,
  currency        NVARCHAR(10) NOT NULL DEFAULT 'INR',
  payment_method  NVARCHAR(50),
  payment_gateway_id NVARCHAR(100),
  transaction_id  NVARCHAR(100),
  status          NVARCHAR(20) NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  refund_amount   DECIMAL(10,2),
  refund_date     DATETIME2,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF OBJECT_ID('reviews', 'U') IS NULL
CREATE TABLE reviews (
  review_id       INT IDENTITY(1,1) PRIMARY KEY,
  booking_id      INT REFERENCES bookings(booking_id),
  customer_id     INT NOT NULL REFERENCES users(user_id),
  salon_id        INT NOT NULL REFERENCES salons(salon_id),
  rating          SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  review_text     NVARCHAR(MAX),
  photos          NVARCHAR(MAX) DEFAULT '[]',   -- JSON array as text
  salon_response  NVARCHAR(MAX),
  helpful_count   INT NOT NULL DEFAULT 0,
  created_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
  updated_at      DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'idx_reviews_salon')
CREATE INDEX idx_reviews_salon ON reviews(salon_id);
