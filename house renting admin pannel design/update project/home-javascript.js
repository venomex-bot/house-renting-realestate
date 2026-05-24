 const login_card_animated = document.querySelector('.login-card');

        window.addEventListener('load', () => {
            
            setTimeout(() => {
                login_card_animated.classList.add("login-card-animated");
            }, 100);
        });

        // Default credentials
        const DEFAULT_USERNAME = "venom";
        const DEFAULT_PASSWORD = "venom123";
        
       
        // DOM Elements
        const loginContainer = document.getElementById('loginContainer');
       
        const loginForm = document.getElementById('loginForm');
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const passwordToggle = document.getElementById('passwordToggle');
        const loginBtn = document.getElementById('loginBtn');
        const errorMessage = document.getElementById('error-message-paragraph');
        
      
       
        
     
       
       
        
        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Check if user is already logged in
            const savedLogin = localStorage.getItem('realEstateAdminLoggedIn');
            const savedUsername = localStorage.getItem('realEstateAdminUsername');
            
            if (savedLogin === 'true' && savedUsername === DEFAULT_USERNAME) {
                handleSuccessfulLogin();
            }
            
            // Set up event listeners
            setupEventListeners();
            
            // Initialize the background images display
            updateBackgroundCount();
            renderBackgroundImages();
            updatePreview();
            
            // Set default credentials placeholder
            usernameInput.placeholder = `e.g., "${DEFAULT_USERNAME}"`;
        });
        
        // Set up all event listeners
        function setupEventListeners() {
            // Login form submission
            loginForm.addEventListener('submit', handleLoginSubmit);
            
            // Toggle password visibility
            passwordToggle.addEventListener('click', togglePasswordVisibility);
            
            
            
           
          
           
       
        }
        
        // Handle login form submission
        function handleLoginSubmit(e) {
            e.preventDefault();
            
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Simple validation
            if (!username || !password) {
                showError("Please enter username and password.");
                return;
            }
            
            // Disable login button while checking
            loginBtn.disabled = true;
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            
            // Simulate API call delay
            setTimeout(() => {
                // Check credentials
                if (username === DEFAULT_USERNAME && password === DEFAULT_PASSWORD) {
                    // Successful login
                    errorMessage.classList.remove('display-error-message');
                    errorMessage.textContent = '';
                    
                    // Save login state if "Remember me" is checked
                    if (rememberMe) {
                        localStorage.setItem('realEstateAdminLoggedIn', 'true');
                        localStorage.setItem('realEstateAdminUsername', username);
                    }
                    
                    handleSuccessfulLogin();
                } else {
                    // Failed login
                    showError("Invalid username or password. Please try again.");
                    
                    // Reenable login button
                    loginBtn.disabled = false;
                    loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login to Dashboard';
                    
                    // Clear password field
                    passwordInput.value = '';
                    passwordInput.focus();

                   
                }
            }, 1000);
        }
        
        // Toggle password visibility
        function togglePasswordVisibility() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.innerHTML = type === 'password' ? '<i class="far fa-eye"></i>' : '<i class="far fa-eye-slash"></i>';
        }
        
       
        function handleSuccessfulLogin() {
            loginForm.reset();
          window.location.href = "adminPanel.html";

        }
        
        // Handle logout
        function handleLogout() {
            if (confirm("Are you sure you want to logout?")) {
                // Clear localStorage
                localStorage.removeItem('realEstateAdminLoggedIn');
                localStorage.removeItem('realEstateAdminUsername');
                
                // Hide admin panel, show login
                adminPanel.style.display = 'none';
                loginContainer.style.display = 'flex';
                
                // Reset to dashboard section
                navigateToSection('dashboard');
                
                // Clear password field
                passwordInput.value = '';
                usernameInput.focus();
                
                showToast('Logged Out', 'You have been successfully logged out.', 'success');
            }
        }
        
        // Navigate to different sections
        function navigateToSection(section) {
            // Update current section
            currentSection = section;
            
            // Update active menu item
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('data-section') === section) {
                    item.classList.add('active');
                }
            });
            
            // Hide all sections
            document.querySelectorAll('.content-section').forEach(section => {
                section.style.display = 'none';
            });
            
            // Show the selected section
            document.getElementById(section + 'Section').style.display = 'block';
            
            // Update page title
            const titles = {
                dashboard: 'Dashboard Overview',
                properties: 'Property Management',
                agents: 'Agent Management',
                backgrounds: 'Homepage Background Images',
                settings: 'System Settings',
                payments: 'Payment Management'
            };
            
            pageTitle.textContent = titles[section] || 'Admin Panel';
            
            // If navigating to backgrounds, refresh the list
            if (section === 'backgrounds') {
                renderBackgroundImages();
                updatePreview();
            }
        }
        
        // Handle search
        function handleSearch() {
            const searchTerm = searchInput.value.toLowerCase();
            
            if (currentSection === 'backgrounds') {
                // Filter background images
                const filtered = backgroundImages.filter(img => 
                    img.title.toLowerCase().includes(searchTerm) || 
                    img.description.toLowerCase().includes(searchTerm)
                );
                
                renderBackgroundImages(filtered);
            }
        }
        
        // Handle file selection
        function handleFileSelect(e) {
            const file = e.target.files[0];
            processSelectedFile(file);
        }
        
        // Handle drag over
        function handleDragOver(e) {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        }
        
        // Handle drag leave
        function handleDragLeave(e) {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
        }
        
        // Handle drop
        function handleDrop(e) {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                processSelectedFile(file);
            } else {
                showToast('Invalid File', 'Please upload an image file (JPG, PNG, or WebP).', 'error');
            }
        }
        
        // Process selected file
        function processSelectedFile(file) {
            if (!file) return;
            
            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                showToast('File Too Large', 'Maximum file size is 5MB. Please choose a smaller image.', 'error');
                return;
            }
            
            // Check file type
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                showToast('Invalid File Type', 'Please upload a JPG, PNG, or WebP image.', 'error');
                return;
            }
            
            selectedFile = file;
            
            // Display file info
            const fileSize = (file.size / (1024 * 1024)).toFixed(2);
            fileInfo.innerHTML = `
                <strong>Selected File:</strong> ${file.name}<br>
                <strong>Size:</strong> ${fileSize} MB<br>
                <strong>Type:</strong> ${file.type}
            `;
            
            // Preview the image
            const reader = new FileReader();
            reader.onload = function(e) {
                // Update settings form with default values
                const fileName = file.name.replace(/\.[^/.]+$/, ""); // Remove extension
                imageTitle.value = fileName;
                currentSettings.title = fileName;
                
                // Enable save button
                saveBackgroundSettings.disabled = false;
                
                // Show preview
                previewContainer.style.backgroundImage = `url(${e.target.result})`;
                updatePreviewOverlay();
                
                showToast('Image Loaded', 'Image successfully loaded. Adjust settings and save to add to backgrounds.', 'success');
            };
            reader.readAsDataURL(file);
        }
        
        // Update settings from form
        function updateSettings() {
            currentSettings = {
                title: imageTitle.value,
                position: imagePosition.value,
                overlay: parseInt(overlayOpacity.value),
                size: backgroundSize.value,
                description: imageDescription.value
            };
            
            // Update preview
            updatePreviewOverlay();
        }
        
        // Update preview overlay
        function updatePreviewOverlay() {
            if (previewContainer.style.backgroundImage) {
                previewContainer.style.backgroundPosition = currentSettings.position;
                previewContainer.style.backgroundSize = currentSettings.size;
                previewOverlay.style.backgroundColor = `rgba(0, 0, 0, ${currentSettings.overlay / 100})`;
            }
        }
        
        // Save background settings
        function saveSettings() {
            if (!selectedFile) {
                showToast('No Image Selected', 'Please select an image to upload.', 'error');
                return;
            }
            
            // Create a new background image object
            const newId = backgroundImages.length > 0 ? Math.max(...backgroundImages.map(img => img.id)) + 1 : 1;
            const reader = new FileReader();
            
            reader.onload = function(e) {
                const newBackground = {
                    id: newId,
                    title: currentSettings.title || 'Untitled Background',
                    url: e.target.result,
                    description: currentSettings.description,
                    uploaded: new Date().toISOString().split('T')[0],
                    size: `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`,
                    active: backgroundImages.length === 0, // Make active if no other images
                    position: currentSettings.position,
                    overlay: currentSettings.overlay,
                    sizeType: currentSettings.size
                };
                
                // If this is the first image or user wants to make it active, deactivate others
                if (newBackground.active) {
                    backgroundImages.forEach(img => img.active = false);
                }
                
                // Add to the array
                backgroundImages.push(newBackground);
                
                // Reset form
                backgroundSettingsForm.reset();
                selectedFile = null;
                fileInfo.innerHTML = '';
                saveBackgroundSettings.disabled = true;
                
                // Update UI
                updateBackgroundCount();
                renderBackgroundImages();
                updatePreview();
                
                showToast('Background Added', 'New background image has been successfully added.', 'success');
            };
            
            reader.readAsDataURL(selectedFile);
        }
        
        // Render background images
        function renderBackgroundImages(images = backgroundImages) {
            backgroundsGrid.innerHTML = '';
            
            if (images.length === 0) {
                backgroundsGrid.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-images"></i>
                        <h3>No Background Images Found</h3>
                        <p>Upload your first background image using the upload area above.</p>
                    </div>
                `;
                return;
            }
            
            images.forEach(img => {
                const backgroundCard = document.createElement('div');
                backgroundCard.className = 'background-card';
                backgroundCard.innerHTML = `
                    <img src="${img.url}" alt="${img.title}" class="background-image">
                    <div class="background-info">
                        <h3 class="background-title">${img.title}</h3>
                        <div class="background-meta">
                            <span>Uploaded: ${img.uploaded}</span>
                            <span>Size: ${img.size}</span>
                        </div>
                        <div class="background-status ${img.active ? 'status-active' : 'status-inactive'}">
                            <i class="fas fa-${img.active ? 'check-circle' : 'times-circle'}"></i> ${img.active ? 'Currently Active' : 'Inactive'}
                        </div>
                        <p style="color: var(--gray-color); font-size: 14px; margin-bottom: 15px;">${img.description || 'No description'}</p>
                        <div class="background-actions">
                            <button class="action-btn set-active ${img.active ? 'disabled' : ''}" data-id="${img.id}" ${img.active ? 'disabled' : ''}>
                                <i class="fas fa-check"></i> ${img.active ? 'Active' : 'Set as Active'}
                            </button>
                            <button class="action-btn delete" data-id="${img.id}">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    </div>
                `;
                
                backgroundsGrid.appendChild(backgroundCard);
            });
            
            // Add event listeners to buttons
            document.querySelectorAll('.action-btn.set-active:not(.disabled)').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    setActiveBackground(id);
                });
            });
            
            document.querySelectorAll('.action-btn.delete').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.getAttribute('data-id'));
                    deleteBackground(id);
                });
            });
        }
        
        // Set active background
        function setActiveBackground(id) {
            // Deactivate all backgrounds
            backgroundImages.forEach(img => img.active = false);
            
            // Activate the selected one
            const background = backgroundImages.find(img => img.id === id);
            if (background) {
                background.active = true;
                
                // Update UI
                renderBackgroundImages();
                updatePreview();
                updateBackgroundCount();
                
                showToast('Background Activated', `"${background.title}" is now the active homepage background.`, 'success');
            }
        }
        
        // Delete background
        function deleteBackground(id) {
            const background = backgroundImages.find(img => img.id === id);
            const wasActive = background ? background.active : false;
            
            if (confirm(`Are you sure you want to delete "${background ? background.title : 'this background'}"?`)) {
                // Remove from array
                backgroundImages = backgroundImages.filter(img => img.id !== id);
                
                // If we deleted the active one and there are other images, activate the first one
                if (wasActive && backgroundImages.length > 0) {
                    backgroundImages[0].active = true;
                }
                
                // Update UI
                renderBackgroundImages();
                updatePreview();
                updateBackgroundCount();
                
                showToast('Background Deleted', 'Background image has been successfully deleted.', 'success');
            }
        }
        
        // Update background count
        function updateBackgroundCount() {
            const activeCount = backgroundImages.filter(img => img.active).length;
            backgroundCount.textContent = backgroundImages.length;
            
            // Update badge with active count if there are backgrounds
            if (backgroundImages.length > 0) {
                backgroundCount.textContent = `${backgroundImages.length} (${activeCount} active)`;
            }
        }
        
        // Update preview
        function updatePreview() {
            const activeBackground = backgroundImages.find(img => img.active);
            
            if (activeBackground) {
                previewContainer.style.backgroundImage = `url(${activeBackground.url})`;
                previewContainer.style.backgroundPosition = activeBackground.position;
                previewContainer.style.backgroundSize = activeBackground.sizeType;
                previewOverlay.style.backgroundColor = `rgba(0, 0, 0, ${activeBackground.overlay / 100})`;
            } else {
                previewContainer.style.backgroundImage = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
                previewContainer.style.backgroundPosition = 'center';
                previewContainer.style.backgroundSize = 'cover';
                previewOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
            }
        }
        
        // Show error message
        function showError(message) {
            errorMessage.textContent = message;
            errorMessage.classList.add('display-error-message');
            
            // Hide error after 5 seconds
            setTimeout(() => {
                errorMessage.classList.remove('display-error-message');
            }, 100000);
        }
        
        // Show toast notification
        function showToast(title, message, type = 'success') {
            toastTitle.textContent = title;
            toastMessage.textContent = message;
            
            // Update icon based on type
            const toastIcon = toast.querySelector('.toast-icon');
            toastIcon.className = 'toast-icon ' + type;
            toastIcon.innerHTML = `<i class="fas fa-${type === 'success' ? 'check' : 'exclamation-circle'}"></i>`;
            
            // Show toast
            toast.classList.add('show');
            
            // Hide after 5 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 5000);
        }
        
        // Simulate notification click
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.addEventListener('click', function() {
                showToast('Notifications', 'You have 5 unread notifications', 'success');
            });
        }



















        




















