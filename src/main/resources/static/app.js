// This runs *after* the HTML is loaded, ensuring all elements are available
document.addEventListener('DOMContentLoaded', () => {

    // Get references to our two "pages"
    const pageList = document.getElementById('page-list');
    const pageReport = document.getElementById('page-report');

    // Get references to our navigation buttons
    const navList = document.getElementById('nav-list');
    const navReport = document.getElementById('nav-report');

    // Get references to the content containers
    const issueListContainer = document.getElementById('issue-list-container');
    const reportForm = document.getElementById('report-form');

    // --- All of our code for today will go inside this DOMContentLoaded event ---

    // --- Navigation Logic ---

        // Listen for a click on the "Report Issue" button
// --- Navigation Logic (UPDATED with active class) ---

        navReport.addEventListener('click', () => {
            pageList.classList.add('hidden');
            pageReport.classList.remove('hidden');

            // --- ADD THESE TWO LINES ---
            navReport.classList.add('active'); // Add active to the clicked button
            navList.classList.remove('active'); // Remove from the other
        });

        navList.addEventListener('click', () => {
            pageReport.classList.add('hidden');
            pageList.classList.remove('hidden'); 
            loadAllIssues();

            // --- ADD THESE TWO LINES ---
            navList.classList.add('active'); // Add active to the clicked button
            navReport.classList.remove('active'); // Remove from the other
        });

    // --- Function to Fetch and Display Issues ---

        // --- Function to Fetch and Display Issues (UPDATED for filters) ---
        async function loadAllIssues(category = 'all') { // 1. Added a parameter!

            // 2. Build the URL dynamically based on the category
            let url = '/api/issues';
            if (category !== 'all') {
                url += `?category=${category}`; // e.g., /api/issues?category=road
            }

            // Call our Java backend's GET endpoint
            const response = await fetch(url); // 3. Use the new dynamic URL

            // ... the rest of the function is exactly the same! ...
            const issues = await response.json();

            issueListContainer.innerHTML = ''; 

            if (issues.length === 0) {
                issueListContainer.innerHTML = '<p>No issues reported yet.</p>';
                return;
            }

            issues.forEach(issue => {
                const issueCard = document.createElement('div');
                issueCard.className = 'issue-card';
                issueCard.innerHTML = `
                    <h3>${issue.title}</h3>
                    <p><strong>Category:</strong> ${issue.category}</p>
                    <p><strong>Status:</strong> ${issue.status}</p>
                    <p><strong>Location:</strong> ${issue.location}</p>
                    <p><strong>Reported:</strong> ${new Date(issue.reportedOn).toLocaleString()}</p>
                `;
                issueListContainer.appendChild(issueCard);
            });
        }

        // --- Final Steps for this part ---

        // 1. Uncomment (remove the //) from the navList event listener
        //    so it looks like this:
        
        //    navList.addEventListener('click', () => {
        //        pageReport.classList.add('hidden');
        //        pageList.classList.remove('hidden'); 
        //        loadAllIssues(); // <--- UNCOMMENT THIS
        //    });

           // --- Event Listeners for Filter Buttons ---
            const filterButtons = document.querySelectorAll('.filter-btn');

            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    // 1. Get the category from the button's "data-category" attribute
                    const category = btn.dataset.category;

                    // 2. Call our updated function with that category
                    loadAllIssues(category);

                    // 3. (Polish) Update the "active" class
                    // Remove .active from all buttons
                    filterButtons.forEach(b => b.classList.remove('active'));
                    // Add .active to just the one we clicked
                    btn.classList.add('active');
                });
            });

        // 2. Call the function one time when the page loads
        //    Add this line at the very bottom, right before the final "});"
        //
           loadAllIssues();    

        

    // --- Function to Submit a New Issue ---

        // Listen for the "submit" event on the form
        reportForm.addEventListener('submit', async (event) => {
            
            // 1. Stop the form from doing its default "reload the page" action
            event.preventDefault(); 

            // 2. Get the data from the form inputs
            const newIssue = {
                title: document.getElementById('title').value,
                category: document.getElementById('category').value,
                location: document.getElementById('location').value,
                description: document.getElementById('description').value,
            };

            // 3. Call our Java backend's POST /api/issues endpoint
            await fetch('/api/issues', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', // Tell the server we're sending JSON
                },
                body: JSON.stringify(newIssue), // Convert our JS object to a JSON string
            });

            // 4. After submitting, clear the form...
            reportForm.reset();
            
            // 5. ...and "click" the nav button to go back to the (updated) list page!
            navList.click(); 
        });    

});