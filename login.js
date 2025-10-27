document.addEventListener('DOMContentLoaded', () => {

    // ---------------------------------------------
    // --- Mock Nurse Database (with Gender) ---
    // ---------------------------------------------
    const mockNurseDatabase = {
        '1234567': {
            name: 'Alice Smith R.N.',
            contact: '09172345678',
            email: 'alice.smith@gmail.com',
            gender: 'Female', // ADDED GENDER
        },
        '8901234': {
            name: 'Richard Roe B.S.N.',
            contact: '09189876543',
            email: 'richard.roe@mockmail.com',
            gender: 'Male', // ADDED GENDER
        },
    };

    // ---------------------------------------------
    // --- Mock Student Database (with Gender) ---
    // ---------------------------------------------
    const mockStudentDatabase = {
        'COL-000123': {
            name: 'Ben Clark',
            course: 'BSN',
            block: 'B-1A',
            gender: 'Male',
            contact: '0934567891',
            email: 'benclark@gmail.com', // ADDED GENDER
        },
        'COL-000456': {
            name: 'Eva Green',
            course: 'BSN',
            block: 'B-2C',
            gender: 'Female',
            contact: '09351567841',
            email: 'evagreen@gmail.com', // ADDED GENDER
        },
    };

    // --- Form Toggling Logic ---
    const toggleLinks = document.querySelectorAll('.toggle-link');
    const formWrappers = {
        login: document.getElementById('loginContainer'),
        signup: document.getElementById('signupContainer'),
        forgotPassword: document.getElementById('forgotPasswordContainer')
    };

    const showForm = (targetFormId) => {
        for (const id in formWrappers) {
            const wrapper = formWrappers[id];
            if (id === targetFormId) {
                wrapper.classList.add('active-form');
            } else {
                wrapper.classList.remove('active-form');
            }
        }
    };

    toggleLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const target = link.getAttribute('data-target');
            if (target) {
                showForm(target);
            }
        });
    });

    // --- Dynamic Sign Up Form Logic ---
    const userTypeSelect = document.getElementById('signupUserType');
    const nurseFields = document.querySelectorAll('.nurse-field');
    const studentFields = document.querySelectorAll('.student-field');

    // Get input elements for form data
    const signupLicenseInput = document.getElementById('signupLicense');
    const signupSchoolIDInput = document.getElementById('signupSchoolID');
    const signupNameInput = document.getElementById('signupName');
    const signupContactInput = document.getElementById('signupContact');
    const signupEmailInput = document.getElementById('signupEmail');
    const signupPasswordInput = document.getElementById('signupPassword');
    const signupProfileInput = document.getElementById('signupProfile');
    const signupCourseInput = document.getElementById('signupCourse');
    const signupBlockInput = document.getElementById('signupBlock');
    const signupGenderInput = document.getElementById('signupGender'); // NEW: Get Gender input


    const toggleFields = (fields, isRequired) => {
        fields.forEach(group => {
            const input = group.querySelector('input, select');
            if (input && input.type !== 'file') {
                // Keep password and profile fields optional for pre-filling
                if (input !== signupPasswordInput && input !== signupProfileInput) {
                     input.required = isRequired;
                }
            }
            group.style.display = isRequired ? 'block' : 'none';
        });
    };

    // UPDATED: Added gender to clearing
    const clearAllFields = () => {
        signupLicenseInput.value = '';
        signupSchoolIDInput.value = '';
        signupNameInput.value = '';
        signupContactInput.value = '';
        signupEmailInput.value = '';
        signupPasswordInput.value = '';
        signupCourseInput.value = '';
        signupBlockInput.value = '';
        signupGenderInput.value = ''; // CLEAR GENDER FIELD
        // Do not clear signupProfileInput.value due to security restrictions on file inputs
    };

    const updateSignUpFields = (userType) => {
        // Always clear fields when changing user type to prevent stale data
        clearAllFields();

        if (userType === 'nurse') {
            toggleFields(nurseFields, true);
            toggleFields(studentFields, false);
            signupNameInput.disabled = false;
        } else if (userType === 'student') {
            toggleFields(studentFields, true);
            toggleFields(nurseFields, false);
        } else {
            toggleFields(nurseFields, false);
            toggleFields(studentFields, false);
        }
    };

    userTypeSelect.addEventListener('change', (event) => {
        updateSignUpFields(event.target.value);
    });
    updateSignUpFields(userTypeSelect.value);


    // --------------------------------------------------------
    // --- Student ID Lookup Logic (UPDATED for Gender) ---
    // --------------------------------------------------------
    signupSchoolIDInput.addEventListener('input', () => {
        const schoolID = signupSchoolIDInput.value.trim().toUpperCase();

        if (userTypeSelect.value !== 'student') return;

        // Reset the dependent fields if School ID is cleared
        if (schoolID.length === 0) {
            signupNameInput.value = '';
            signupNameInput.disabled = false;
            signupCourseInput.value = '';
            signupBlockInput.value = '';
            signupGenderInput.value = '';
            signupContactInput.value = '';
            signupEmailInput.value = ''; // CLEAR GENDER
            return;
        }

        // Check against the mock database
        if (schoolID.startsWith('COL-') && schoolID.length === 10) {
            const studentData = mockStudentDatabase[schoolID];

            if (studentData) {
                // Auto-fill the fields
                signupNameInput.value = studentData.name;
                signupCourseInput.value = studentData.course;
                signupBlockInput.value = studentData.block;
                signupGenderInput.value = studentData.gender;
                signupContactInput.value = studentData.contact;
                signupEmailInput.value = studentData.email; // AUTO-FILL GENDER

                // Disable the name and gender fields to enforce data accuracy
                signupNameInput.disabled = true;
                signupGenderInput.disabled = true; // DISABLE GENDER

                console.log(`Student ID ${schoolID} found. Information pre-filled.`);
            } else {
                // Clear and enable fields if the ID is not found
                signupNameInput.value = '';
                signupNameInput.disabled = false;
                signupCourseInput.value = '';
                signupBlockInput.value = '';
                signupGenderInput.value = ''; // CLEAR GENDER
                signupGenderInput.disabled = false; // ENABLE GENDER

                console.log(`Student ID ${schoolID} not found. Please enter details manually.`);
            }
        } else {
            // Re-enable if the user clears the school ID or enters an invalid format
            signupNameInput.disabled = false;
            signupGenderInput.disabled = false; // RE-ENABLE GENDER
        }
    });

    // --------------------------------------------------------
    // --- Nurse License Number Lookup Logic (UPDATED for Gender) ---
    // --------------------------------------------------------
    signupLicenseInput.addEventListener('input', () => {
        const licenseNumber = signupLicenseInput.value.trim();

        if (userTypeSelect.value !== 'nurse') return;

        // Reset the dependent fields if license number is cleared
        if (licenseNumber.length === 0) {
            signupNameInput.value = '';
            signupContactInput.value = '';
            signupEmailInput.value = '';
            signupNameInput.disabled = false;
            signupGenderInput.value = ''; // CLEAR GENDER
            return;
        }

        // Simulate a database/API lookup (only proceeds if 7 characters are entered)
        if (licenseNumber.length === 7) {
            const nurseData = mockNurseDatabase[licenseNumber];

            if (nurseData) {
                // Auto-fill the fields
                signupNameInput.value = nurseData.name;
                signupContactInput.value = nurseData.contact;
                signupEmailInput.value = nurseData.email;
                signupGenderInput.value = nurseData.gender; // AUTO-FILL GENDER

                // Disable fields to prevent editing pre-filled data
                signupNameInput.disabled = true;
                signupGenderInput.disabled = true; // DISABLE GENDER

                console.log(`License ${licenseNumber} found. Information pre-filled.`);
            } else {
                // Clear and enable fields if the license number is not found
                signupNameInput.value = '';
                signupContactInput.value = '';
                signupEmailInput.value = '';
                signupNameInput.disabled = false;
                signupGenderInput.value = ''; // CLEAR GENDER
                signupGenderInput.disabled = false; // ENABLE GENDER

                console.log(`License ${licenseNumber} not found.`);
            }
        }
    });

    // --- LOGIN FORM ---
    document.getElementById('loginForm').addEventListener('submit', (event) => {
        event.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();

        let users = JSON.parse(localStorage.getItem('users')) || [];

        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            // Save session
            localStorage.setItem('currentUserData', JSON.stringify(foundUser));

            if (foundUser.userType === 'student') {
                window.location.href = 'student.html';
            } else if (foundUser.userType === 'nurse') {
                window.location.href = 'nurse.html';
            }
        } else {
            alert("Invalid email or password. Please try again.");
        }
    });

    // --- SIGN UP FORM ---
    document.getElementById('signupForm').addEventListener('submit', (event) => {
        event.preventDefault();

        const type = userTypeSelect.value;
        const profileFile = document.getElementById('signupProfile').files[0];

        if (profileFile) {
            const reader = new FileReader();
            reader.onload = function(e) {
                saveUserData(type, e.target.result, profileFile.name);
            };
            reader.readAsDataURL(profileFile);
        } else {
            saveUserData(type, null, 'No file uploaded');
        }
    });

    // UPDATED: Added gender to userData object
    function saveUserData(type, profileData, profileFileName) {
        const userData = {
            userType: type,
            name: document.getElementById('signupName').value,
            contact: document.getElementById('signupContact').value,
            email: document.getElementById('signupEmail').value,
            password: document.getElementById('signupPassword').value,
            gender: document.getElementById('signupGender').value, // SAVING GENDER
            profileFileName: profileFileName,
            profileData: profileData
        };

        if (type === 'nurse') {
            userData.licenseNumber = document.getElementById('signupLicense').value;
        } else if (type === 'student') {
            userData.schoolId = document.getElementById('signupSchoolID').value;
            userData.course = document.getElementById('signupCourse').value;
            userData.block = document.getElementById('signupBlock').value;
        }

        let users = JSON.parse(localStorage.getItem('users')) || [];
        // Check for duplicate email before pushing
        const existingUser = users.find(u => u.email === userData.email);
        if (existingUser) {
             alert("An account with this email already exists.");
             return;
        }

        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));

        // also set current user (session)
        localStorage.setItem('currentUserData', JSON.stringify(userData));

        if (type === 'student') {
            window.location.href = 'student.html';
        } else if (type === 'nurse') {
            window.location.href = 'nurse.html';
        } else {
            alert("Please select a valid user type to complete registration.");
        }
    }

    // --- FORGOT PASSWORD FORM ---
    document.getElementById('forgotPasswordForm').addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Password reset link sent to ' + document.getElementById('resetEmail').value);
        showForm('login');
    });
});