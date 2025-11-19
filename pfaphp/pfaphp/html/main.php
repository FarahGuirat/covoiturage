<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    header("Location: login.html");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TEasyRide - Covoiturage Tunisie</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/lucide-static@latest/font/lucide.css" />
    <link rel="stylesheet" href="main.css">
</head>
<body>
    <div class="header">
    <div class="logo"><img src="image/logo.png" alt="" style="position: absolute;
    top: 10px;
    left: 20px;
    height: 50px;"></div>
        <form class="search-bar">
            <input type="text" placeholder="Search for rides...">
            <button type="submit"><i class="fas fa-search"></i></button>
        </form>
        <div class="user-menu">
            <div class="notification-badge">
                <i class="fas fa-bell"></i>
                <span class="badge">3</span>
            </div>
            <div class="notification-badge">
                <i class="fas fa-envelope"></i>
                <span class="badge">1</span>
            </div>
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User Profile" id="profilePhoto" class="profile-photo">
        </div>
    </div>

    <div class="main-container">
        <div class="sidebar">
            <ul class="sidebar-menu">
                <li class="active" data-tab="home"><i class="fas fa-home"></i> <span>Home</span></li>
                <li data-tab="my-rides"><i class="fas fa-car"></i> <span>My Rides</span></li>
                <li data-tab="upcoming"><i class="fas fa-calendar-alt"></i> <span>Upcoming</span></li>
                <li data-tab="history"><i class="fas fa-history"></i> <span>History</span></li>
                <li data-tab="reviews"><i class="fas fa-star"></i> <span>Reviews</span></li>
                <li data-tab="settings"><i class="fas fa-cog"></i> <span>Settings</span></li>
                <li data-tab="help"><i class="fas fa-question-circle"></i> <span>Help</span></li>
            </ul>
        </div>
        
        <div class="content">
            <!-- Home Content -->
            <div class="content-section home-content active">
                <div class="post-ride">
                    <h2>Post a Ride</h2>
                    <form id="postRideForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="from">From</label>
                                <input type="text" id="from" placeholder="Departure location" required>
                            </div>
                            <div class="form-group">
                                <label for="to">To</label>
                                <input type="text" id="to" placeholder="Destination" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="date">Date</label>
                                <input type="date" id="date" required>
                            </div>
                            <div class="form-group">
                                <label for="time">Time</label>
                                <input type="time" id="time" required>
                            </div>
                            <div class="form-group">
                                <label for="seats">Seats</label>
                                <input type="number" id="seats" placeholder="Available seats" min="1" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="price">Price per seat (DT)</label>
                            <input type="number" id="price" placeholder="Price" step="0.01" required>
                        </div>
                        <button type="submit" class="post-button">Post Ride</button>
                    </form>
                </div>
                
                <div class="rides-feed" id="ridesFeed">
                    <!-- Rides will be dynamically inserted here -->
                </div>
            </div>
            
            <!-- My Rides Content -->
            <div class="content-section my-rides-content">
                <h2>My Rides</h2>
                <div class="rides-tabs">
                    <div class="rides-tab active" data-subtab="driver">As Driver</div>
                    <div class="rides-tab" data-subtab="passenger">As Passenger</div>
                </div>
                
                <div id="driverRides">
                    <h3>Rides You're Offering</h3>
                    <div class="rides-feed" id="myDriverRides">
                        <!-- Driver rides will be inserted here -->
                    </div>
                </div>
                
                <div id="passengerRides" style="display: none;">
                    <h3>Rides You've Booked</h3>
                    <div class="rides-feed" id="myPassengerRides">
                        <!-- Passenger rides will be inserted here -->
                    </div>
                </div>
            </div>
            
            <!-- Upcoming Content -->
            <div class="content-section upcoming-content">
                <h2>Upcoming Rides</h2>
                <div class="rides-feed" id="upcomingRidesFeed">
                    <!-- Upcoming rides will be inserted here -->
                </div>
            </div>
            
            <!-- History Content -->
            <div class="content-section history-content">
                <h2>Ride History</h2>
                <div class="rides-feed" id="historyRidesFeed">
                    <!-- History rides will be inserted here -->
                </div>
            </div>
            
            <!-- Reviews Content -->
            <div class="content-section reviews-content">
                <h2>Your Reviews</h2>
                <div class="reviews-feed" id="reviewsFeed">
                    <!-- Reviews will be inserted here -->
                </div>
            </div>
            
            <!-- Settings Content -->
            <div class="content-section settings-content">
                <h2>Account Settings</h2>
                <form id="settingsForm">
                    <div class="form-group">
                        <label for="name">Full Name</label>
                        <input type="text" id="name" value="Mohamed Ben Ali" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" value="mohamed@example.com" required>
                    </div>
                    <div class="form-group">
                        <label for="phone">Phone</label>
                        <input type="tel" id="phone" value="+216 12 345 678" required>
                    </div>
                    <div class="form-group">
                        <label for="password">Change Password</label>
                        <input type="password" id="password" placeholder="New password">
                    </div>
                    <button type="submit" class="post-button">Save Changes</button>
                </form>
            </div>
            
            <!-- Help Content -->
            <div class="content-section help-content">
                <h2>Help Center</h2>
                <div class="faq-section">
                    <h3>Frequently Asked Questions</h3>
                    <div class="faq-item">
                        <h4>How to post a ride?</h4>
                        <p>Go to the home page and click on "Post a Ride". Fill in your ride details and publish it.</p>
                    </div>
                    <div class="faq-item">
                        <h4>How to book a ride?</h4>
                        <p>Find a ride that interests you in the list and click on "Book". You will receive a confirmation email.</p>
                    </div>
                    <div class="faq-item">
                        <h4>How to contact support?</h4>
                        <p>You can contact us by email at support@teasyride.tn or by phone at +216 70 123 456.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="right-sidebar">
            <div class="filter-section">
                <h3>Filter Rides</h3>
                <form id="filterForm">
                    <div class="form-group">
                        <input type="text" placeholder="From...">
                    </div>
                    <div class="form-group">
                        <input type="text" placeholder="To...">
                    </div>
                    <div class="form-group">
                        <input type="date" placeholder="Date">
                    </div>
                    <h4>Price Range</h4>
                    <div class="form-row">
                        <div class="form-group">
                            <input type="number" placeholder="Min DT" min="0">
                        </div>
                        <div class="form-group">
                            <input type="number" placeholder="Max DT" min="0">
                        </div>
                    </div>
                    <h4>Rating</h4>
                    <div class="filter-option">
                        <input type="checkbox" id="rating5">
                        <label for="rating5">★★★★★</label>
                    </div>
                    <div class="filter-option">
                        <input type="checkbox" id="rating4">
                        <label for="rating4">★★★★☆ & above</label>
                    </div>
                    <div class="filter-option">
                        <input type="checkbox" id="rating3">
                        <label for="rating3">★★★☆☆ & above</label>
                    </div>
                    <button type="submit" class="post-button">Apply Filters</button>
                </form>
            </div>
            
            <div class="upcoming-rides" id="sidebarUpcomingRides">
                <h3>Your Upcoming Rides</h3>
                <!-- Upcoming rides will be dynamically inserted here -->
            </div>
        </div>
    </div>

    <script src="main.js"></script>
</body>
</html>