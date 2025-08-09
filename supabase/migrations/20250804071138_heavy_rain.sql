/*
  # Seed Sample Data

  1. Sample Courses
  2. Sample Blog Posts
  3. Sample Economic Events
  4. Sample Users (will be created through auth)
*/

-- Insert sample courses
INSERT INTO courses (title, description, instructor, duration, lessons_count, level, price, image_url, rating, students_count, certificate_available, tags, is_published) VALUES
('Complete Forex Trading Masterclass', 'Master the fundamentals of forex trading from currency pairs to advanced strategies. Learn risk management, technical analysis, and market psychology.', 'Michael Rodriguez', '12 hours', 45, 'beginner', 199.00, 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 4.8, 2847, true, '{"Forex", "Technical Analysis", "Risk Management"}', true),

('Advanced Price Action Trading', 'Deep dive into price action strategies, candlestick patterns, and market structure analysis for professional trading.', 'Sarah Chen', '8 hours', 32, 'advanced', 299.00, 'https://images.pexels.com/photos/6770604/pexels-photo-6770604.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 4.9, 1523, true, '{"Price Action", "Candlesticks", "Market Structure"}', true),

('Cryptocurrency Trading Fundamentals', 'Learn to trade cryptocurrencies safely and profitably. Understand blockchain technology, DeFi, and crypto market dynamics.', 'Alex Rivera', '10 hours', 38, 'intermediate', 249.00, 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 4.7, 3241, true, '{"Cryptocurrency", "Blockchain", "DeFi"}', true),

('Stock Market Analysis & Investing', 'Comprehensive guide to stock market investing, fundamental analysis, and building a diversified portfolio.', 'Emily Johnson', '15 hours', 52, 'beginner', 179.00, 'https://images.pexels.com/photos/6802135/pexels-photo-6802135.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 4.6, 4156, true, '{"Stocks", "Fundamental Analysis", "Portfolio Management"}', true),

('Trading Psychology Mastery', 'Master your emotions and develop the psychological edge needed for consistent trading success.', 'Dr. James Wilson', '6 hours', 24, 'intermediate', 149.00, 'https://images.pexels.com/photos/6802078/pexels-photo-6802078.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 4.9, 1876, false, '{"Psychology", "Mindset", "Discipline"}', true),

('Options Trading Strategies', 'Learn advanced options strategies for income generation and portfolio protection in any market condition.', 'David Thompson', '14 hours', 48, 'advanced', 349.00, 'https://images.pexels.com/photos/6780789/pexels-photo-6780789.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 4.8, 987, true, '{"Options", "Derivatives", "Income Strategies"}', true);

-- Insert sample blog posts
INSERT INTO blog_posts (title, excerpt, content, image_url, categories, read_time, is_published, published_at) VALUES
('The Complete Guide to Risk Management in Trading', 'Learn how proper risk management is the key to long-term trading success and how to implement effective strategies to protect your capital.', 'Risk management is the cornerstone of successful trading...', 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '{"Risk Management", "Trading Strategy"}', '8 min read', true, now() - interval '3 days'),

('Technical Analysis: Moving Averages Explained', 'An in-depth look at how moving averages work, the different types, and how to use them effectively in your trading strategy.', 'Moving averages are one of the most popular technical indicators...', 'https://images.pexels.com/photos/6770604/pexels-photo-6770604.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '{"Technical Analysis", "Chart Patterns"}', '10 min read', true, now() - interval '1 week'),

('Fundamental Analysis: Key Economic Indicators to Watch', 'Discover the most important economic indicators that drive market movements and how to interpret them for trading opportunities.', 'Economic indicators provide crucial insights into market direction...', 'https://images.pexels.com/photos/6774756/pexels-photo-6774756.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '{"Fundamental Analysis", "Economic Indicators"}', '12 min read', true, now() - interval '2 weeks'),

('Psychology of Trading: Overcoming Common Biases', 'Explore the psychological biases that affect trading decisions and learn practical techniques to maintain emotional discipline.', 'Trading psychology is often overlooked but critically important...', 'https://images.pexels.com/photos/6802135/pexels-photo-6802135.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', '{"Trading Psychology", "Mindset"}', '9 min read', true, now() - interval '3 weeks');

-- Insert sample economic events
INSERT INTO economic_events (date, time, currency, impact, event, previous, forecast, actual) VALUES
(CURRENT_DATE, '08:30:00', 'USD', 'high', 'Non-Farm Payrolls', '200K', '180K', 'Pending'),
(CURRENT_DATE, '10:00:00', 'EUR', 'medium', 'Manufacturing PMI', '52.1', '52.3', 'Pending'),
(CURRENT_DATE, '14:15:00', 'GBP', 'medium', 'BOE Governor Bailey Speech', '-', '-', 'Pending'),
(CURRENT_DATE + 1, '01:30:00', 'AUD', 'high', 'Interest Rate Decision', '0.75%', '0.75%', 'Pending'),
(CURRENT_DATE + 1, '09:30:00', 'USD', 'low', 'Crude Oil Inventories', '-2.1M', '-1.8M', 'Pending'),
(CURRENT_DATE + 2, '08:30:00', 'USD', 'high', 'CPI m/m', '0.3%', '0.2%', 'Pending'),
(CURRENT_DATE + 2, '19:00:00', 'USD', 'high', 'FOMC Statement', '-', '-', 'Pending'),
(CURRENT_DATE + 3, '04:30:00', 'JPY', 'medium', 'GDP q/q', '0.4%', '0.5%', 'Pending'),
(CURRENT_DATE + 3, '10:00:00', 'EUR', 'medium', 'Retail Sales m/m', '-0.1%', '0.3%', 'Pending'),
(CURRENT_DATE + 4, '12:00:00', 'GBP', 'high', 'MPC Meeting Minutes', '-', '-', 'Pending');