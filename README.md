# 🏛️ Municipal Fault Reporter

A civic tech web application that enables citizens to report municipal issues like potholes, water leaks, and electrical problems with geolocation support.

## 🎯 Features

- **Issue Reporting Form**: Multiple issue types (potholes, water leaks, electricity, etc.)
- **Geolocation Integration**: Capture exact GPS coordinates using browser's Geolocation API
- **Supabase Backend**: Cloud database for storing reports
- **Responsive Design**: Works on desktop and mobile devices
- **User-Friendly Interface**: Clean, modern UI with visual feedback

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Supabase (PostgreSQL)
- **APIs**: Geolocation API
- **Hosting**: Can be deployed to Netlify, Vercel, or GitHub Pages

## 📋 Setup Instructions

### 1. Supabase Setup

1. Go to [Supabase](https://supabase.com) and create a free account
2. Create a new project
3. Go to the SQL Editor and run this SQL to create the table:

```sql
-- Create fault_reports table
CREATE TABLE fault_reports (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    issue_type TEXT NOT NULL,
    description TEXT NOT NULL,
    latitude FLOAT8,
    longitude FLOAT8,
    reporter_name TEXT,
    reporter_contact TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security
ALTER TABLE fault_reports ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert
CREATE POLICY "Allow public insert" ON fault_reports
    FOR INSERT TO anon
    WITH CHECK (true);

-- Create a policy that allows anyone to view
CREATE POLICY "Allow public select" ON fault_reports
    FOR SELECT TO anon
    USING (true);
```

4. Get your Supabase credentials:
   - Go to Project Settings → API
   - Copy the `Project URL`
   - Copy the `anon/public` key

### 2. Configure the App

1. Open `app.js`
2. Replace the following lines with your Supabase credentials:

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // Your Project URL
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // Your anon/public key
```

### 3. Run the App

#### Option A: Using Live Server (VS Code)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

#### Option B: Using Python HTTP Server
```bash
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

#### Option C: Direct File Access
Simply open `index.html` in your browser (Note: some browsers may restrict geolocation on file:// protocol)

## 🚀 Usage

1. **Select Issue Type**: Choose from pothole, water leak, electricity, etc.
2. **Describe the Issue**: Provide details about the problem
3. **Capture Location**: Click "Get My Location" to use GPS coordinates
4. **Optional Info**: Add your name and contact (optional)
5. **Submit**: Click "Submit Report" to send to database

## 📊 View Reports in Supabase

1. Go to your Supabase project
2. Click on "Table Editor"
3. Select `fault_reports` table
4. View all submitted reports with their coordinates

## 🌐 Deployment

### Deploy to Netlify
1. Create account on [Netlify](https://netlify.com)
2. Drag and drop your project folder
3. Update Supabase URL in deployed app if needed

### Deploy to Vercel
1. Create account on [Vercel](https://vercel.com)
2. Import project from GitHub or upload directly
3. Deploy

### Deploy to GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select branch to deploy
4. Your app will be live at `https://username.github.io/repo-name`

## 🔐 Security Notes

- The `anon` key is safe to use in frontend (it has limited permissions)
- Row Level Security (RLS) policies control what users can do
- For production, consider adding rate limiting
- Add email verification for reporter contact if needed

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;  /* Change this */
    --primary-hover: #1d4ed8;
    /* ... */
}
```

### Add More Issue Types
Edit the select options in `index.html`:
```html
<option value="new_type">🆕 New Issue Type</option>
```

## 📈 Future Enhancements

- [ ] Admin dashboard to view/manage reports
- [ ] Email notifications when report is submitted
- [ ] Image upload for issue evidence
- [ ] Map view showing all reported issues
- [ ] Status tracking (pending → in-progress → resolved)
- [ ] Reverse geocoding to show street address
- [ ] SMS notifications for status updates

## 🤝 Contributing

This is a portfolio project, but suggestions are welcome!

## 📝 License

MIT License - Feel free to use for your portfolio

## 👨‍💻 Portfolio Note

This project demonstrates:
- Frontend development (HTML/CSS/JS)
- API integration (Geolocation API)
- Cloud database usage (Supabase)
- Real-world problem solving (civic tech)
- Responsive design principles
- User experience (UX) design

Perfect for showing BBD your ability to build practical, impactful solutions for public sector challenges!
