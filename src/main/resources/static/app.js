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
        navReport.addEventListener('click', () => {
            pageList.classList.add('hidden'); // Hide the list page
            pageReport.classList.remove('hidden'); // Show the report page
        });

        // Listen for a click on the "View Issues" button
        navList.addEventListener('click', () => {
            pageReport.classList.add('hidden'); // Hide the report page
            pageList.classList.remove('hidden'); // Show the list page
            
            // We'll also refresh the list every time we click here
            // (We will build this function in the next step)
            // loadAllIssues(); 
        });

    // --- Function to Fetch and Display Issues ---

        async function loadAllIssues() {
            // Call our Java backend's GET /api/issues endpoint
            const response = await fetch('/api/issues');
            
            // Wait for the response and parse it as JSON
            const issues = await response.json();

            // Clear out any old content
            issueListContainer.innerHTML = ''; 

            if (issues.length === 0) {
                issueListContainer.innerHTML = '<p>No issues reported yet.</p>';
                return; // Stop here
            }
            
            // Loop through each issue in the array
            issues.forEach(issue => {
                // Create a new div "card" for each issue
                const issueCard = document.createElement('div');
                issueCard.className = 'issue-card'; // So we can style it (from style.css)
                
                // Use template literals (backticks) to build the HTML
                issueCard.innerHTML = `
                    <h3>${issue.title}</h3>
                    <p><strong>Category:</strong> ${issue.category}</p>
                    <p><strong>Status:</strong> ${issue.status}</p>
                    <p><strong>Location:</strong> ${issue.location}</p>
                    <p><strong>Reported:</strong> ${new Date(issue.reportedOn).toLocaleString()}</p>
                `;
                
                // Add the new card to the container
                issueListContainer.appendChild(issueCard);
            });
        }

        // --- Final Steps for this part ---

        // 1. Uncomment (remove the //) from the navList event listener
        //    so it looks like this:
        
           navList.addEventListener('click', () => {
               pageReport.classList.add('hidden');
               pageList.classList.remove('hidden'); 
               loadAllIssues(); // <--- UNCOMMENT THIS
           });

        // 2. Call the function one time when the page loads
        //    Add this line at the very bottom, right before the final "});"
        //
        //    loadAllIssues();    

        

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