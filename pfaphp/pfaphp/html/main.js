// Main Application Class
class TEasyRide {
    constructor() {
        this.currentUser = null;
        this.rides = [];
        this.upcomingRides = [];
        this.pastRides = [];
        this.reviews = [];
        this.filteredRides = [];
        this.currentTab = 'home';
        this.currentSubTab = 'driver';
        this.notifications = [
            { id: 1, type: 'message', title: 'New message', content: 'You have a new message from Leila', read: false, date: '2023-06-12' },
            { id: 2, type: 'ride', title: 'Ride booked', content: 'Ahmed booked a seat in your ride to Sousse', read: false, date: '2023-06-11' },
            { id: 3, type: 'reminder', title: 'Upcoming ride', content: 'Your ride to Bizerte is tomorrow at 10:00', read: true, date: '2023-06-10' }
        ];

        this.init();
    }

    // Initialize the application
    init() {
        this.loadSampleData();
        this.setupEventListeners();
        this.checkLoginStatus();
        this.renderActiveTab();
        this.renderNotificationBadges();
    }

    // Load sample data for demonstration
    loadSampleData() {
        // Sample user data
        this.currentUser = {
            id: 1,
            name: "Mohamed Ben Ali",
            email: "mohamed@example.com",
            phone: "+216 12 345 678",
            profilePhoto: "https://randomuser.me/api/portraits/men/32.jpg",
            rating: 4.8,
            joinedDate: "2023-01-15",
            car: {
                model: "Peugeot 208",
                color: "White",
                year: "2020",
                comfort: "Comfortable"
            }
        };
    
        // All possible preferences
        const allPreferences = [
            {id: 1, name: 'No smoking in the car', code: 'no_smoking'},
            {id: 2, name: 'No music or radio', code: 'no_music'},
            {id: 3, name: 'Limited conversation', code: 'limited_conversation'},
            {id: 4, name: 'Complete silence during ride', code: 'complete_silence'},
            {id: 5, name: 'No phone use while driving', code: 'no_phone_while_driving'},
            {id: 6, name: 'No strong perfumes', code: null},
            {id: 7, name: 'No eating in the car', code: null},
            {id: 8, name: 'No drinks except water', code: null},
            {id: 9, name: 'Minimal stops during trip', code: null},
            {id: 10, name: 'AC must be available', code: null},
            {id: 11, name: 'Recent vehicle (<5 years)', code: 'recent_vehicle'},
            {id: 12, name: 'Spacious vehicle', code: 'spacious_vehicle'},
            {id: 13, name: 'Leather seats', code: 'leather_seats'},
            {id: 14, name: 'Sunroof available', code: null},
            {id: 15, name: 'Heated seats', code: null},
            {id: 16, name: 'Cruise control', code: null},
            {id: 17, name: 'Rearview camera', code: null},
            {id: 18, name: 'Built-in GPS', code: null},
            {id: 19, name: 'USB charger', code: null},
            {id: 20, name: 'Large trunk space', code: null},
            {id: 21, name: 'Experienced driver (5+ years)', code: 'experienced_driver'},
            {id: 22, name: 'Non-smoking driver', code: null},
            {id: 23, name: 'Punctual driver', code: 'punctual_driver'},
            {id: 24, name: 'Calm driver', code: 'calm_driver'},
            {id: 25, name: 'Eco-friendly driving', code: null},
            {id: 26, name: 'Max 110km/h on highway', code: null},
            {id: 27, name: 'Professional driver', code: null},
            {id: 28, name: 'Driver speaks English', code: null},
            {id: 29, name: 'Driver with verified reviews', code: null},
            {id: 30, name: 'Driver with 4+ star rating', code: null},
            {id: 31, name: 'Adjustable seats', code: null},
            {id: 32, name: 'Extra legroom', code: 'extra_legroom'},
            {id: 33, name: 'Front seat only', code: null},
            {id: 34, name: 'Easy door access', code: null},
            {id: 35, name: 'Tinted windows', code: null},
            {id: 36, name: 'Neck pillow available', code: null},
            {id: 37, name: 'Blanket available', code: null},
            {id: 38, name: 'Bottled water provided', code: null},
            {id: 39, name: 'Power outlet available', code: 'power_outlet'},
            {id: 40, name: 'WiFi available', code: 'wifi_available'}
        ];
    
        // Function to get random preferences
        const getRandomPreferences = () => {
            const count = Math.floor(Math.random() * 5) + 1; // 1-5 preferences
            const shuffled = [...allPreferences].sort(() => 0.5 - Math.random());
            return shuffled.slice(0, count);
        };
    
        // Sample rides data with preferences
        this.rides = [
            {
                id: 1,
                driver: {
                    id: 1,
                    name: "Mohamed Ben Ali",
                    photo: "https://randomuser.me/api/portraits/men/32.jpg",
                    rating: 4.8
                },
                from: "Tunis",
                to: "Sousse",
                date: "2023-06-15",
                time: "08:00",
                seats: 3,
                price: 12.5,
                car: {
                    model: "Peugeot 208",
                    color: "White",
                    comfort: "Comfortable"
                },
                passengers: [
                    {
                        id: 2,
                        name: "Leila Trabelsi",
                        photo: "https://randomuser.me/api/portraits/women/44.jpg"
                    },
                    {
                        id: 3,
                        name: "Ahmed Khemiri",
                        photo: "https://randomuser.me/api/portraits/men/22.jpg"
                    }
                ],
                status: "upcoming",
                preferences: [
                    allPreferences[0],  // No smoking
                    allPreferences[4],  // No phone while driving
                    allPreferences[10], // Recent vehicle
                    allPreferences[31]  // Adjustable seats
                ]
            },
            {
                id: 2,
                driver: {
                    id: 4,
                    name: "Samir Boukadida",
                    photo: "https://randomuser.me/api/portraits/men/65.jpg",
                    rating: 4.5
                },
                from: "Sfax",
                to: "Tunis",
                date: "2023-06-16",
                time: "14:30",
                seats: 2,
                price: 15.0,
                car: {
                    model: "Hyundai i20",
                    color: "Red",
                    comfort: "Standard"
                },
                passengers: [
                    {
                        id: 1,
                        name: "Mohamed Ben Ali",
                        photo: "https://randomuser.me/api/portraits/men/32.jpg"
                    }
                ],
                status: "upcoming",
                preferences: [
                    allPreferences[1],  // No music
                    allPreferences[20], // Large trunk space
                    allPreferences[38]  // Bottled water provided
                ]
            },
            {
                id: 3,
                driver: {
                    id: 5,
                    name: "Amira Chennoufi",
                    photo: "https://randomuser.me/api/portraits/women/33.jpg",
                    rating: 4.9
                },
                from: "Hammamet",
                to: "Nabeul",
                date: "2023-06-10",
                time: "09:15",
                seats: 4,
                price: 8.0,
                car: {
                    model: "Renault Clio",
                    color: "Blue",
                    comfort: "Luxury"
                },
                passengers: [],
                status: "available",
                preferences: [
                    allPreferences[2],  // Limited conversation
                    allPreferences[12], // Leather seats
                    allPreferences[23], // Punctual driver
                    allPreferences[39]  // WiFi available
                ]
            },
            {
                id: 4,
                driver: {
                    id: 1,
                    name: "Mohamed Ben Ali",
                    photo: "https://randomuser.me/api/portraits/men/32.jpg",
                    rating: 4.8
                },
                from: "Tunis",
                to: "Bizerte",
                date: "2023-05-28",
                time: "10:00",
                seats: 3,
                price: 10.0,
                car: {
                    model: "Peugeot 208",
                    color: "White",
                    comfort: "Comfortable"
                },
                passengers: [
                    {
                        id: 6,
                        name: "Youssef Ben Ammar",
                        photo: "https://randomuser.me/api/portraits/men/41.jpg"
                    }
                ],
                status: "completed",
                preferences: [
                    allPreferences[3],  // Complete silence
                    allPreferences[21], // Experienced driver
                    allPreferences[32]  // Extra legroom
                ]
            },
            {
                id: 5,
                driver: {
                    id: 7,
                    name: "Karim Ben Youssef",
                    photo: "https://randomuser.me/api/portraits/men/75.jpg",
                    rating: 4.7
                },
                from: "Monastir",
                to: "Mahdia",
                date: "2023-06-18",
                time: "16:45",
                seats: 3,
                price: 7.5,
                car: {
                    model: "Kia Rio",
                    color: "Black",
                    comfort: "Standard"
                },
                passengers: [],
                status: "available",
                preferences: getRandomPreferences() // Random preferences for this ride
            }
        ];
    
        // Sample reviews data
        this.reviews = [
            {
                id: 1,
                rideId: 4,
                reviewer: {
                    id: 6,
                    name: "Youssef Ben Ammar",
                    photo: "https://randomuser.me/api/portraits/men/41.jpg"
                },
                rating: 5,
                comment: "Excellent driver, very punctual and comfortable car. I recommend!",
                date: "2023-05-29"
            },
            {
                id: 2,
                rideId: 1,
                reviewer: {
                    id: 2,
                    name: "Leila Trabelsi",
                    photo: "https://randomuser.me/api/portraits/women/44.jpg"
                },
                rating: 4,
                comment: "Good trip but a little delay at departure.",
                date: "2023-05-20"
            }
        ];
    
        // Categorize rides
        this.categorizeRides();
    

        // Sample reviews data
        this.reviews = [
            {
                id: 1,
                rideId: 4,
                reviewer: {
                    id: 6,
                    name: "Youssef Ben Ammar",
                    photo: "https://randomuser.me/api/portraits/men/41.jpg"
                },
                rating: 5,
                comment: "Excellent driver, very punctual and comfortable car. I recommend!",
                date: "2023-05-29"
            },
            {
                id: 2,
                rideId: 1,
                reviewer: {
                    id: 2,
                    name: "Leila Trabelsi",
                    photo: "https://randomuser.me/api/portraits/women/44.jpg"
                },
                rating: 4,
                comment: "Good trip but a little delay at departure.",
                date: "2023-05-20"
            }
        ];

        // Categorize rides
        this.categorizeRides();
    }

    // Categorize rides into upcoming and past
    categorizeRides() {
        const today = new Date().toISOString().split('T')[0];

        this.upcomingRides = this.rides.filter(ride =>
            ride.status === 'upcoming' ||
            (ride.status === 'available' && ride.date >= today)
        );

        this.pastRides = this.rides.filter(ride =>
            ride.status === 'completed' ||
            (ride.date < today && ride.status !== 'cancelled')
        );

        // Filter rides where current user is driver or passenger
        this.userDriverRides = this.rides.filter(ride =>
            ride.driver.id === this.currentUser.id
        );

        this.userPassengerRides = this.rides.filter(ride =>
            ride.passengers.some(p => p.id === this.currentUser.id)
        );
    }

    // Setup event listeners
    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.sidebar-menu li').forEach(item => {
            item.addEventListener('click', () => {
                const tab = item.getAttribute('data-tab');
                this.switchTab(tab);
            });
        });

        // Sub-tab navigation (My Rides)
        document.querySelectorAll('.rides-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.currentSubTab = tab.getAttribute('data-subtab');
                this.renderMyRidesTab();
            });
        });

        // Post ride form
        document.getElementById('postRideForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handlePostRide();
        });

        // Profile photo click
        document.getElementById('profilePhoto').addEventListener('click', (e) => {
            e.stopPropagation();
            this.showProfileDropdown();
        });

        // Click outside to close dropdowns
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-menu') && !e.target.closest('.profile-dropdown')) {
                this.hideProfileDropdown();
            }
            if (!e.target.closest('.notification-badge') && !e.target.closest('.notifications-dropdown')) {
                this.hideNotificationsDropdown();
            }
        });

        // Settings form
        document.getElementById('settingsForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSettingsUpdate();
        });

        // Filter form
        document.getElementById('filterForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.applyFilters();
        });

        // Notification badges
        document.querySelectorAll('.notification-badge').forEach(badge => {
            badge.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showNotificationsDropdown(badge.querySelector('i').classList.contains('fa-bell'));
            });
        });

        // Search form
        document.querySelector('.search-bar').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSearch();
        });
    }

    // Handle post ride form submission
    handlePostRide() {
        // Get form values
        const from = document.getElementById('from').value;
        const to = document.getElementById('to').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const seats = parseInt(document.getElementById('seats').value);
        const price = parseFloat(document.getElementById('price').value);

        // Validate inputs
        if (!from || !to || !date || !time || !seats || !price) {
            this.showAlert('Please fill all required fields', 'error');
            return;
        }

        // Create new ride
        const newRide = {
            id: Date.now(),
            driver: {
                id: this.currentUser.id,
                name: this.currentUser.name,
                photo: this.currentUser.profilePhoto,
                rating: this.currentUser.rating
            },
            from,
            to,
            date,
            time,
            seats,
            price,
            car: this.currentUser.car,
            passengers: [],
            status: 'available'
        };

        // Add to rides array
        this.rides.push(newRide);
        this.categorizeRides();

        // Refresh the rides feed
        this.renderActiveTab();

        // Reset form
        document.getElementById('postRideForm').reset();

        // Show success message
        this.showAlert('Ride posted successfully!', 'success');
        
        // Add notification
        this.addNotification('ride', 'Ride posted', `You posted a ride from ${from} to ${to}`);
    }

    // Handle settings update
    handleSettingsUpdate() {
        // In a real app, this would update the user profile
        this.showAlert('Settings saved successfully!', 'success');
    }

    // Apply filters to rides
    applyFilters() {
        const form = document.getElementById('filterForm');
        const from = form.querySelector('input:nth-of-type(1)').value.toLowerCase();
        const to = form.querySelector('input:nth-of-type(2)').value.toLowerCase();
        const date = form.querySelector('input[type="date"]').value;
        const minPrice = parseFloat(form.querySelector('input:nth-of-type(4)').value) || 0;
        const maxPrice = parseFloat(form.querySelector('input:nth-of-type(5)').value) || Infinity;

        this.filteredRides = this.rides.filter(ride => {
            const matchesFrom = !from || ride.from.toLowerCase().includes(from);
            const matchesTo = !to || ride.to.toLowerCase().includes(to);
            const matchesDate = !date || ride.date === date;
            const matchesPrice = ride.price >= minPrice && ride.price <= maxPrice;
            
            return matchesFrom && matchesTo && matchesDate && matchesPrice;
        });

        // Show filtered results
        if (this.currentTab === 'home') {
            this.renderHomeContent(true);
        }
        
        this.showAlert('Filters applied successfully!', 'success');
    }

    // Handle search
    handleSearch() {
        const searchTerm = document.querySelector('.search-bar input').value.toLowerCase();
        
        if (!searchTerm) {
            this.showAlert('Please enter a search term', 'error');
            return;
        }
        
        this.filteredRides = this.rides.filter(ride => 
            ride.from.toLowerCase().includes(searchTerm) || 
            ride.to.toLowerCase().includes(searchTerm) ||
            ride.driver.name.toLowerCase().includes(searchTerm)
        );
        
        // Show search results
        if (this.currentTab === 'home') {
            this.renderHomeContent(true);
        }
        
        this.showAlert(`Found ${this.filteredRides.length} rides matching "${searchTerm}"`, 'success');
    }

    // Add a notification
    addNotification(type, title, content) {
        const newNotification = {
            id: Date.now(),
            type,
            title,
            content,
            read: false,
            date: new Date().toISOString().split('T')[0]
        };
        
        this.notifications.unshift(newNotification);
        this.renderNotificationBadges();
    }

    // Render notification badges
    renderNotificationBadges() {
        const unreadCount = this.notifications.filter(n => !n.read).length;
        const messageCount = this.notifications.filter(n => n.type === 'message' && !n.read).length;
        
        document.querySelectorAll('.notification-badge .badge').forEach(badge => {
            const isMessageBadge = badge.closest('.notification-badge').querySelector('i').classList.contains('fa-envelope');
            badge.textContent = isMessageBadge ? messageCount : unreadCount;
            badge.style.display = (isMessageBadge ? messageCount : unreadCount) > 0 ? 'block' : 'none';
        });
    }

    // Show notifications dropdown
    showNotificationsDropdown(isGeneralNotifications = true) {
        this.hideNotificationsDropdown();

        const dropdown = document.createElement('div');
        dropdown.className = 'dropdown-menu notifications-dropdown';
        
        const filteredNotifications = isGeneralNotifications 
            ? this.notifications.filter(n => n.type !== 'message')
            : this.notifications.filter(n => n.type === 'message');
        
        if (filteredNotifications.length === 0) {
            dropdown.innerHTML = '<p class="no-notifications">No notifications</p>';
        } else {
            dropdown.innerHTML = `
                <div class="dropdown-header">
                    <h3>${isGeneralNotifications ? 'Notifications' : 'Messages'}</h3>
                    ${isGeneralNotifications ? '<a href="#" class="mark-all-read">Mark all as read</a>' : ''}
                </div>
                <div class="dropdown-list">
                    ${filteredNotifications.map(notification => `
                        <div class="dropdown-item ${notification.read ? '' : 'unread'}" data-id="${notification.id}">
                            <div class="notification-icon">
                                ${this.getNotificationIcon(notification.type)}
                            </div>
                            <div class="notification-content">
                                <h4>${notification.title}</h4>
                                <p>${notification.content}</p>
                                <small>${this.formatDate(notification.date)}</small>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${isGeneralNotifications ? '<div class="dropdown-footer"><a href="#" class="view-all">View all notifications</a></div>' : ''}
            `;
        }

        document.body.appendChild(dropdown);
        
        // Position the dropdown below the notification badge
        const badge = document.querySelector(isGeneralNotifications ? '.fa-bell' : '.fa-envelope').closest('.notification-badge');
        const rect = badge.getBoundingClientRect();
        dropdown.style.top = `${rect.bottom + window.scrollY}px`;
        dropdown.style.right = `${window.innerWidth - rect.right}px`;
        
        // Add event listeners
        dropdown.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', () => {
                const notificationId = parseInt(item.getAttribute('data-id'));
                this.markNotificationAsRead(notificationId);
                item.classList.remove('unread');
            });
        });
        
        if (isGeneralNotifications) {
            const markAllRead = dropdown.querySelector('.mark-all-read');
            if (markAllRead) {
                markAllRead.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.markAllNotificationsAsRead();
                });
            }
        }

        this.notificationsDropdown = dropdown;
    }

    // Get notification icon based on type
    getNotificationIcon(type) {
        switch (type) {
            case 'message': return '<i class="fas fa-envelope"></i>';
            case 'ride': return '<i class="fas fa-car"></i>';
            case 'reminder': return '<i class="fas fa-clock"></i>';
            case 'payment': return '<i class="fas fa-money-bill-wave"></i>';
            default: return '<i class="fas fa-bell"></i>';
        }
    }

    // Mark notification as read
    markNotificationAsRead(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification && !notification.read) {
            notification.read = true;
            this.renderNotificationBadges();
        }
    }

    // Mark all notifications as read
    markAllNotificationsAsRead() {
        this.notifications.forEach(n => n.read = true);
        this.renderNotificationBadges();
        this.hideNotificationsDropdown();
        this.showAlert('All notifications marked as read', 'success');
    }

    // Hide notifications dropdown
    hideNotificationsDropdown() {
        if (this.notificationsDropdown) {
            this.notificationsDropdown.remove();
            this.notificationsDropdown = null;
        }
    }

    // Switch between main tabs
    switchTab(tab) {
        this.currentTab = tab;
        this.renderActiveTab();

        // Update active class in sidebar
        document.querySelectorAll('.sidebar-menu li').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-tab') === tab) {
                item.classList.add('active');
            }
        });
    }

    // Render the active tab content
    renderActiveTab() {
        // Hide all content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show active section
        document.querySelector(`.${this.currentTab}-content`).classList.add('active');

        // Render specific content based on tab
        switch (this.currentTab) {
            case 'home':
                this.renderHomeContent();
                break;
            case 'my-rides':
                this.renderMyRidesTab();
                break;
            case 'upcoming':
                this.renderUpcomingRides();
                break;
            case 'history':
                this.renderHistoryRides();
                break;
            case 'reviews':
                this.renderReviews();
                break;
            case 'settings':
                this.renderSettings();
                break;
            case 'help':
                // Help content is static
                break;
        }

        // Always render upcoming rides in sidebar
        this.renderSidebarUpcomingRides();
    }

    // Render home page content
    renderHomeContent(filtered = false) {
        const ridesFeed = document.getElementById('ridesFeed');
        ridesFeed.innerHTML = '';

        let ridesToShow = filtered ? this.filteredRides : this.rides;

        // Show available rides (filter out rides where user is driver or already passenger)
        const availableRides = ridesToShow.filter(ride =>
            ride.status === 'available' &&
            ride.driver.id !== this.currentUser.id &&
            !ride.passengers.some(p => p.id === this.currentUser.id)
        );

        if (availableRides.length === 0) {
            ridesFeed.innerHTML = '<p class="no-rides">No rides available at the moment. Check back later or post your own ride.</p>';
            return;
        }

        availableRides.forEach(ride => {
            const card = this.createRideCard(ride);
            
            // Add book button for available rides
            if (ride.status === 'available') {
                const bookButton = document.createElement('button');
                bookButton.className = 'button button-primary button-small';
                bookButton.innerHTML = '<i class="fas fa-ticket-alt"></i> Book Ride';
                bookButton.addEventListener('click', () => this.bookRide(ride.id));
                
                const buttonContainer = document.createElement('div');
                buttonContainer.className = 'ride-actions';
                buttonContainer.appendChild(bookButton);
                card.appendChild(buttonContainer);
            }
            
            ridesFeed.appendChild(card);
        });
    }

    // Book a ride
    bookRide(rideId) {
        const ride = this.rides.find(r => r.id === rideId);
        if (!ride) return;

        if (ride.seats <= 0) {
            this.showAlert('No seats available on this ride', 'error');
            return;
        }

        // Add current user as passenger
        ride.passengers.push({
            id: this.currentUser.id,
            name: this.currentUser.name,
            photo: this.currentUser.profilePhoto
        });

        ride.seats -= 1;
        
        // If no seats left, mark as full
        if (ride.seats <= 0) {
            ride.status = 'upcoming';
        }

        this.categorizeRides();
        this.renderActiveTab();
        
        this.showAlert(`You've successfully booked a ride to ${ride.to}`, 'success');
        this.addNotification('ride', 'Ride booked', `You booked a ride from ${ride.from} to ${ride.to}`);
    }

    // Render my rides tab
    renderMyRidesTab() {
        const driverRidesContainer = document.getElementById('driverRides');
        const passengerRidesContainer = document.getElementById('passengerRides');
        const myDriverRides = document.getElementById('myDriverRides');
        const myPassengerRides = document.getElementById('myPassengerRides');

        // Update active tab styling
        document.querySelectorAll('.rides-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-subtab') === this.currentSubTab) {
                tab.classList.add('active');
            }
        });

        // Show/hide containers based on current subtab
        if (this.currentSubTab === 'driver') {
            driverRidesContainer.style.display = 'block';
            passengerRidesContainer.style.display = 'none';

            // Render driver rides
            myDriverRides.innerHTML = '';
            if (this.userDriverRides.length === 0) {
                myDriverRides.innerHTML = '<p class="no-rides">You haven\'t posted any rides yet.</p>';
            } else {
                this.userDriverRides.forEach(ride => {
                    const card = this.createRideCard(ride, true);
                    
                    // Add delete button for driver's rides
                    const deleteButton = document.createElement('button');
                    deleteButton.className = 'button button-danger button-small';
                    deleteButton.innerHTML = '<i class="fas fa-trash"></i> Delete';
                    deleteButton.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.deleteRide(ride.id);
                    });

                    // Add view passengers button if there are passengers
                    if (ride.passengers.length > 0) {
                        const passengersButton = document.createElement('button');
                        passengersButton.className = 'button button-secondary button-small';
                        passengersButton.innerHTML = `<i class="fas fa-users"></i> View Passengers (${ride.passengers.length})`;
                        passengersButton.addEventListener('click', (e) => {
                            e.stopPropagation();
                            this.showPassengersModal(ride);
                        });

                        const buttonContainer = document.createElement('div');
                        buttonContainer.className = 'ride-actions';
                        buttonContainer.appendChild(passengersButton);
                        buttonContainer.appendChild(deleteButton);
                        card.appendChild(buttonContainer);
                    } else {
                        const buttonContainer = document.createElement('div');
                        buttonContainer.className = 'ride-actions';
                        buttonContainer.appendChild(deleteButton);
                        card.appendChild(buttonContainer);
                    }
                    
                    myDriverRides.appendChild(card);
                });
            }
        } else {
            driverRidesContainer.style.display = 'none';
            passengerRidesContainer.style.display = 'block';

            // Render passenger rides
            myPassengerRides.innerHTML = '';
            if (this.userPassengerRides.length === 0) {
                myPassengerRides.innerHTML = '<p class="no-rides">You haven\'t booked any rides yet.</p>';
            } else {
                this.userPassengerRides.forEach(ride => {
                    const card = this.createRideCard(ride);
                    
                    // Add cancel button for upcoming rides
                    if (ride.status === 'upcoming') {
                        const cancelButton = document.createElement('button');
                        cancelButton.className = 'button button-danger button-small';
                        cancelButton.innerHTML = '<i class="fas fa-times"></i> Cancel';
                        cancelButton.addEventListener('click', (e) => {
                            e.stopPropagation();
                            this.cancelBooking(ride.id);
                        });

                        const buttonContainer = document.createElement('div');
                        buttonContainer.className = 'ride-actions';
                        buttonContainer.appendChild(cancelButton);
                        card.appendChild(buttonContainer);
                    }
                    
                    myPassengerRides.appendChild(card);
                });
            }
        }
    }

    // Show passengers modal
    showPassengersModal(ride) {
        this.hideModal();
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Passengers for ride to ${ride.to}</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <ul class="passengers-list">
                        ${ride.passengers.map(passenger => `
                            <li>
                                <img src="${passenger.photo}" alt="${passenger.name}">
                                <div>
                                    <strong>${passenger.name}</strong>
                                    <button class="button button-small button-primary message-button" data-passenger-id="${passenger.id}">
                                        <i class="fas fa-envelope"></i> Message
                                    </button>
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                <div class="modal-footer">
                    <button class="button button-primary close-button">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.classList.add('modal-open');
        
        // Add event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => this.hideModal());
        modal.querySelector('.close-button').addEventListener('click', () => this.hideModal());
        
        modal.querySelectorAll('.message-button').forEach(button => {
            button.addEventListener('click', (e) => {
                const passengerId = parseInt(e.target.closest('button').getAttribute('data-passenger-id'));
                const passenger = ride.passengers.find(p => p.id === passengerId);
                if (passenger) {
                    this.showMessageModal(passenger);
                }
            });
        });
        
        this.currentModal = modal;
    }

    // Show message modal
    showMessageModal(passenger) {
        this.hideModal();
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Message ${passenger.name}</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <form class="message-form">
                        <div class="form-group">
                            <textarea placeholder="Type your message here..." rows="4"></textarea>
                        </div>
                        <button type="submit" class="button button-primary">Send Message</button>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="button button-secondary close-button">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.classList.add('modal-open');
        
        // Add event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => this.hideModal());
        modal.querySelector('.close-button').addEventListener('click', () => this.hideModal());
        
        modal.querySelector('.message-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const message = modal.querySelector('textarea').value;
            if (message.trim()) {
                this.showAlert(`Message sent to ${passenger.name}`, 'success');
                this.hideModal();
            }
        });
        
        this.currentModal = modal;
    }

    // Hide modal
    hideModal() {
        if (this.currentModal) {
            this.currentModal.remove();
            document.body.classList.remove('modal-open');
            this.currentModal = null;
        }
    }

    // Cancel a booking
    cancelBooking(rideId) {
        if (!confirm('Are you sure you want to cancel this booking?')) return;
        
        const ride = this.rides.find(r => r.id === rideId);
        if (!ride) return;
        
        // Remove current user from passengers
        ride.passengers = ride.passengers.filter(p => p.id !== this.currentUser.id);
        ride.seats += 1;
        
        // If ride was full, make it available again
        if (ride.status === 'upcoming' && ride.seats > 0) {
            ride.status = 'available';
        }
        
        this.categorizeRides();
        this.renderActiveTab();
        
        this.showAlert('Booking cancelled successfully', 'success');
        this.addNotification('ride', 'Booking cancelled', `You cancelled your booking for the ride to ${ride.to}`);
    }

    // Render upcoming rides
    renderUpcomingRides() {
        const upcomingRidesFeed = document.getElementById('upcomingRidesFeed');
        upcomingRidesFeed.innerHTML = '';

        if (this.upcomingRides.length === 0) {
            upcomingRidesFeed.innerHTML = '<p class="no-rides">No upcoming rides.</p>';
            return;
        }

        this.upcomingRides.forEach(ride => {
            const card = this.createRideCard(ride);
            
            // Add cancel button for passenger rides
            if (ride.passengers.some(p => p.id === this.currentUser.id)) {
                const cancelButton = document.createElement('button');
                cancelButton.className = 'button button-danger button-small';
                cancelButton.innerHTML = '<i class="fas fa-times"></i> Cancel';
                cancelButton.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.cancelBooking(ride.id);
                });

                const buttonContainer = document.createElement('div');
                buttonContainer.className = 'ride-actions';
                buttonContainer.appendChild(cancelButton);
                card.appendChild(buttonContainer);
            }
            
            upcomingRidesFeed.appendChild(card);
        });
    }

    // Render history rides
    renderHistoryRides() {
        const historyRidesFeed = document.getElementById('historyRidesFeed');
        historyRidesFeed.innerHTML = '';

        if (this.pastRides.length === 0) {
            historyRidesFeed.innerHTML = '<p class="no-rides">No past rides.</p>';
            return;
        }

        this.pastRides.forEach(ride => {
            const card = this.createRideCard(ride);
            
            // Add review button for completed rides where user was passenger
            if (ride.status === 'completed' && ride.passengers.some(p => p.id === this.currentUser.id)) {
                const hasReviewed = this.reviews.some(r => r.rideId === ride.id && r.reviewer.id === this.currentUser.id);
                
                if (!hasReviewed) {
                    const reviewButton = document.createElement('button');
                    reviewButton.className = 'button button-primary button-small';
                    reviewButton.innerHTML = '<i class="fas fa-star"></i> Add Review';
                    reviewButton.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.showReviewModal(ride);
                    });

                    const buttonContainer = document.createElement('div');
                    buttonContainer.className = 'ride-actions';
                    buttonContainer.appendChild(reviewButton);
                    card.appendChild(buttonContainer);
                }
            }
            
            historyRidesFeed.appendChild(card);
        });
    }

    // Show review modal
    showReviewModal(ride) {
        this.hideModal();
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Review your ride to ${ride.to}</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <form class="review-form">
                        <div class="rating-stars">
                            <input type="radio" id="star5" name="rating" value="5"><label for="star5">★</label>
                            <input type="radio" id="star4" name="rating" value="4"><label for="star4">★</label>
                            <input type="radio" id="star3" name="rating" value="3"><label for="star3">★</label>
                            <input type="radio" id="star2" name="rating" value="2"><label for="star2">★</label>
                            <input type="radio" id="star1" name="rating" value="1"><label for="star1">★</label>
                        </div>
                        <div class="form-group">
                            <textarea placeholder="Share your experience..." rows="4" required></textarea>
                        </div>
                        <button type="submit" class="button button-primary">Submit Review</button>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="button button-secondary close-button">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.classList.add('modal-open');
        
        // Add event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => this.hideModal());
        modal.querySelector('.close-button').addEventListener('click', () => this.hideModal());
        
        modal.querySelector('.review-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const rating = parseInt(modal.querySelector('input[name="rating"]:checked')?.value);
            const comment = modal.querySelector('textarea').value;
            
            if (!rating || !comment.trim()) {
                this.showAlert('Please provide both a rating and a comment', 'error');
                return;
            }
            
            // Add new review
            const newReview = {
                id: Date.now(),
                rideId: ride.id,
                reviewer: {
                    id: this.currentUser.id,
                    name: this.currentUser.name,
                    photo: this.currentUser.profilePhoto
                },
                rating,
                comment,
                date: new Date().toISOString().split('T')[0]
            };
            
            this.reviews.push(newReview);
            this.renderActiveTab();
            this.hideModal();
            
            this.showAlert('Thank you for your review!', 'success');
            this.addNotification('review', 'New review', `You reviewed your ride to ${ride.to}`);
        });
        
        this.currentModal = modal;
    }

    // Render reviews
    renderReviews() {
        const reviewsFeed = document.getElementById('reviewsFeed');
        reviewsFeed.innerHTML = '';

        // Filter reviews where current user is the driver or the reviewer
        const userReviews = this.reviews.filter(review => {
            const ride = this.rides.find(r => r.id === review.rideId);
            return ride?.driver.id === this.currentUser.id || review.reviewer.id === this.currentUser.id;
        });

        if (userReviews.length === 0) {
            reviewsFeed.innerHTML = '<p class="no-reviews">No reviews yet.</p>';
            return;
        }

        userReviews.forEach(review => {
            const reviewElement = document.createElement('div');
            reviewElement.className = 'review';

            const ride = this.rides.find(r => r.id === review.rideId);
            const routeInfo = ride ? `${ride.from} to ${ride.to}` : '';
            const isDriverReview = ride?.driver.id === this.currentUser.id;

            reviewElement.innerHTML = `
                <div class="review-header">
                    <img src="${review.reviewer.photo}" alt="${review.reviewer.name}">
                    <div>
                        <strong>${review.reviewer.name}</strong>
                        <small>${this.formatDate(review.date)}</small>
                    </div>
                    <div class="stars">
                        ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                    </div>
                </div>
                <div class="review-content">
                    <p>${review.comment}</p>
                    <small class="route-info">${routeInfo}</small>
                    ${isDriverReview ? '<div class="review-badge"><i class="fas fa-car"></i> Driver</div>' : ''}
                </div>
            `;

            reviewsFeed.appendChild(reviewElement);
        });
    }

    // Render settings
    renderSettings() {
        // Populate form with current user data
        document.getElementById('name').value = this.currentUser.name;
        document.getElementById('email').value = this.currentUser.email;
        document.getElementById('phone').value = this.currentUser.phone;
    }

    // Render upcoming rides in sidebar
    renderSidebarUpcomingRides() {
        const sidebarUpcoming = document.getElementById('sidebarUpcomingRides');
        const upcomingList = sidebarUpcoming.querySelector('.upcoming-list') || document.createElement('div');
        upcomingList.className = 'upcoming-list';
        upcomingList.innerHTML = '';

        const userUpcomingRides = this.upcomingRides.filter(ride =>
            ride.driver.id === this.currentUser.id ||
            ride.passengers.some(p => p.id === this.currentUser.id)
        );

        if (userUpcomingRides.length === 0) {
            upcomingList.innerHTML = '<p class="no-upcoming">No upcoming rides</p>';
        } else {
            userUpcomingRides.forEach(ride => {
                const rideElement = document.createElement('div');
                rideElement.className = 'upcoming-ride';
                rideElement.innerHTML = `
                    <img src="${ride.driver.id === this.currentUser.id ? ride.driver.photo : this.currentUser.profilePhoto}" alt="Profile">
                    <div>
                        <strong>${ride.from} → ${ride.to}</strong>
                        <small>${this.formatDate(ride.date)} at ${ride.time}</small>
                    </div>
                `;
                rideElement.addEventListener('click', () => {
                    this.showRideDetailsModal(ride);
                });
                upcomingList.appendChild(rideElement);
            });
        }

        if (!sidebarUpcoming.querySelector('.upcoming-list')) {
            sidebarUpcoming.appendChild(upcomingList);
        }
    }

    // Show ride details modal
    showRideDetailsModal(ride) {
        this.hideModal();
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Ride Details</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="ride-details-modal">
                        <div class="ride-header">
                            <img src="${ride.driver.photo}" alt="${ride.driver.name}">
                            <div class="ride-info">
                                <h3>${ride.driver.name}</h3>
                                <p><i class="fas fa-star"></i> ${ride.driver.rating.toFixed(1)}</p>
                            </div>
                        </div>
                        <div class="route-details">
                            <div class="route-point">
                                <i class="fas fa-map-marker-alt"></i>
                                <div>
                                    <strong>Departure</strong>
                                    <p>${ride.from}</p>
                                    <small>${ride.date} at ${ride.time}</small>
                                </div>
                            </div>
                            <div class="route-point">
                                <i class="fas fa-flag-checkered"></i>
                                <div>
                                    <strong>Destination</strong>
                                    <p>${ride.to}</p>
                                </div>
                            </div>
                        </div>
                        <div class="car-details">
                            <h4>Car Information</h4>
                            <div class="car-info">
                                <div>
                                    <span>Model:</span>
                                    <span>${ride.car.model}</span>
                                </div>
                                <div>
                                    <span>Color:</span>
                                    <span>${ride.car.color}</span>
                                </div>
                                <div>
                                    <span>Comfort:</span>
                                    <span>${ride.car.comfort}</span>
                                </div>
                            </div>
                        </div>
                        <div class="ride-summary">
                            <div>
                                <span>Seats:</span>
                                <span>${ride.passengers.length} / ${ride.passengers.length + ride.seats}</span>
                            </div>
                            <div>
                                <span>Price per seat:</span>
                                <span>${ride.price} DT</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="button button-secondary close-button">Close</button>
                    ${ride.status === 'available' && ride.driver.id !== this.currentUser.id ? 
                        `<button class="button button-primary book-button">Book Ride</button>` : ''}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.classList.add('modal-open');
        
        // Add event listeners
        modal.querySelector('.close-modal').addEventListener('click', () => this.hideModal());
        modal.querySelector('.close-button').addEventListener('click', () => this.hideModal());
        
        const bookButton = modal.querySelector('.book-button');
        if (bookButton) {
            bookButton.addEventListener('click', () => {
                this.bookRide(ride.id);
                this.hideModal();
            });
        }
        
        this.currentModal = modal;
    }

    // Create a ride card element
    createRideCard(ride, showDeleteButton = false) {
        const card = document.createElement('div');
        card.className = 'ride-card';
        
        // Add status class
        if (ride.status === 'completed') card.classList.add('completed');
        if (ride.status === 'cancelled') card.classList.add('cancelled');
    
        // Format date
        const formattedDate = this.formatDate(ride.date);
    
        // Create preferences badges if they exist
        const preferencesBadges = ride.preferences && ride.preferences.length > 0 
            ? `<div class="preferences-badges">
                  ${ride.preferences.map(pref => 
                      `<span class="preference-badge" title="${pref.name}">
                          <i class="fas ${this.getPreferenceIcon(pref.code)}"></i>
                      </span>`
                  ).join('')}
               </div>`
            : '';
    
        card.innerHTML = `
            <div class="ride-header">
                <img src="${ride.driver.photo}" alt="${ride.driver.name}">
                <div class="ride-info">
                    <h3>${ride.driver.name}</h3>
                    <p><i class="fas fa-star"></i> ${ride.driver.rating.toFixed(1)}</p>
                </div>
            </div>
            <div class="ride-details">
                <div class="route">
                    <p><i class="fas fa-map-marker-alt"></i> ${ride.from}</p>
                    <p><i class="fas fa-flag-checkered"></i> ${ride.to}</p>
                </div>
            </div>
            <div class="ride-meta">
                <div>
                    <p><i class="fas fa-calendar-alt"></i> ${formattedDate}</p>
                    <p><i class="fas fa-clock"></i> ${ride.time}</p>
                </div>
                <div>
                    <p><i class="fas fa-user-friends"></i> ${ride.seats} seats available</p>
                    <div class="price">${ride.price} DT</div>
                </div>
            </div>
            ${preferencesBadges}
        `;
    
        // Make card clickable to show details
        card.addEventListener('click', () => {
            this.showRideDetailsModal(ride);
        });
    
        return card;
    }
    
    // Helper function to get icons for preferences
    getPreferenceIcon(prefCode) {
        const icons = {
            'no_smoking': 'fa-smoking-ban',
            'no_music': 'fa-volume-mute',
            'limited_conversation': 'fa-comment-slash',
            'complete_silence': 'fa-shush',
            'no_phone_while_driving': 'fa-mobile-screen-off',
            'recent_vehicle': 'fa-car-rear',
            'spacious_vehicle': 'fa-car-side',
            'leather_seats': 'fa-chair',
            'experienced_driver': 'fa-id-card',
            'punctual_driver': 'fa-clock',
            'calm_driver': 'fa-head-side-virus',
            'extra_legroom': 'fa-person-rays',
            'power_outlet': 'fa-plug',
            'wifi_available': 'fa-wifi'
        };
        return icons[prefCode] || 'fa-check-circle';
    }

    // Delete a ride
    deleteRide(rideId) {
        if (confirm('Are you sure you want to delete this ride?')) {
            this.rides = this.rides.filter(ride => ride.id !== rideId);
            this.categorizeRides();
            this.renderActiveTab();
            this.showAlert('Ride deleted successfully!', 'success');
        }
    }

    // Show profile dropdown
    showProfileDropdown() {
        this.hideProfileDropdown();

        const profilePhoto = document.getElementById('profilePhoto');
        const dropdown = document.createElement('div');
        dropdown.className = 'profile-dropdown';

        dropdown.innerHTML = `
            <div class="profile-header">
                <img src="${this.currentUser.profilePhoto}" alt="${this.currentUser.name}">
                <div>
                    <strong>${this.currentUser.name}</strong>
                    <small>${this.currentUser.email}</small>
                </div>
            </div>
            <div class="profile-menu">
                <a href="#" class="profile-link"><i class="fas fa-user"></i> Profile</a>
                <a href="#" class="settings-link"><i class="fas fa-cog"></i> Settings</a>
                <a href="#" class="logout-link"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>
        `;

        document.body.appendChild(dropdown);

        // Position the dropdown below the profile photo
        const rect = profilePhoto.getBoundingClientRect();
        dropdown.style.top = `${rect.bottom + window.scrollY}px`;
        dropdown.style.right = `${window.innerWidth - rect.right}px`;

        // Add event listeners
        dropdown.querySelector('.profile-link').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchTab('settings');
            this.hideProfileDropdown();
        });

        dropdown.querySelector('.settings-link').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchTab('settings');
            this.hideProfileDropdown();
        });

        dropdown.querySelector('.logout-link').addEventListener('click', (e) => {
            e.preventDefault();
            this.handleLogout();
        });

        this.profileDropdown = dropdown;
    }

    // Handle logout
    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            // In a real app, this would clear the session
            this.showAlert('Logged out successfully', 'success');
            this.hideProfileDropdown();
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        }
    }

    // Hide profile dropdown
    hideProfileDropdown() {
        if (this.profileDropdown) {
            this.profileDropdown.remove();
            this.profileDropdown = null;
        }
    }

    // Show alert message
    showAlert(message, type = 'info') {
        // Remove any existing alerts
        this.hideAlert();

        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.innerHTML = `
            <div class="alert-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(alert);

        // Position at top center
        alert.style.top = '20px';
        alert.style.left = '50%';
        alert.style.transform = 'translateX(-50%)';

        // Auto-hide after 3 seconds
        setTimeout(() => {
            alert.classList.add('fade-out');
            setTimeout(() => alert.remove(), 300);
        }, 3000);
    }

    // Hide alert message
    hideAlert() {
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) {
            existingAlert.remove();
        }
    }

    // Format date for display
    formatDate(dateString) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    // Check login status (simplified for demo)
    checkLoginStatus() {
        // In a real app, this would check authentication status
        document.getElementById('profilePhoto').src = this.currentUser.profilePhoto;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TEasyRide();
});