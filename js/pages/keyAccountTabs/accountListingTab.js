import { renderAccoutListingTable }  from './functions/functions.js';

import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';

export async function renderAccountListingTab() {
    const html =  `
        <div class="tab-pane fade active show" id="account-listing-tab" role="tabpanel" aria-labelledby="account-list-tab">
            <div class="container-fluid">
                <h1>Account Listing</h1>
                <div class="row mb-2">
                    <div class="col-8">
                        <form id="account-listing-form" class="d-flex align-items-end">
                            <div class="col-4">
                                <div class="me-4">
                                    <label>Enter BRN:</label>
                                    <input type="text" name="brn" id="brn" value=""></input>
                                </div>
                            </div>
                            <div class="col-6 d-flex gap-2">
                                <div>
                                    <input type="radio" name="allrows" value="1" checked/> 
                                    <label>All</label>
                                </div>
                                <div>
                                    <input type="radio" name="allrows" value="0"/> 
                                    <label>Only Undefined Extended Data</label>
                                </div>
                                <div>
                                    <button type="submit" id="btn-account-listing-form-submit" class="btn btn-primary">Submit</button>
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="col-2">
                        <div class="btn btn-primary" id="btn-download-account-list">Download Account List</div>
                    </div>
                    <div class="col-2">
                        <div>
                            <input type="file">
                            <div class="btn btn-primary">Upload Accout list</div>
                        </div>
                    </div>
                </div>


                <div class="card">
                    <div class="card-body">
                        <div class="row">
                            <div class="col-12">
                                <div id="account-listing-table-container">
                                    <div class="error-message" id="account-listing-table-message"></div>
                                    <table id="account-listing-table">
                                        <thead >
                                            <tr id="account-listing-header"></tr>
                                        </thead>
                                        <tbody></tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;


    setTimeout(function() {

        const accountListingTable = document.getElementById('account-listing-table');
        accountListingTable.addEventListener('click', async(e) => {
            const btnUpdateExtendedData = e.target.closest('.btn-update-extended-data');
            if (btnUpdateExtendedData) {
                document.getElementById('account-listing-table-message').innerHTML = "";
                const accId = btnUpdateExtendedData.dataset.accId;
                // 1. Find the parent <tr> of the clicked button
                const row = btnUpdateExtendedData.closest('tr');
                // 2. Find the <select> inside that specific row and get its value
                const extDataId = row.querySelector('.sel-extended-data').value;

                const body = {
                    accId,
                    extDataId
                };
                const url = `${API_BASE}/enterprise301.php?endpoint=update_extended_data`;
                const result = await fetchAPI(url, body);
                try {
                            
                    const response = JSON.parse(result.response);
                    if (result.success == true) {
                        
                        if (response.error_code == 0) {
                            document.getElementById('account-listing-table-message').innerHTML = "Extended Data update successfully";
                        }
                        else {
                            document.getElementById('account-listing-table-message').innerHTML = "Extended Data update fail - " + response.error_description ?? "";
                        }
                    }
                    else {
                        document.getElementById('account-listing-table-message').innerHTML = "Extended Data update fail - " + response.error_description ?? "";
                    }
                }
                catch (err) {
                    document.getElementById('account-listing-table-message').innerHTML = "Extended Data update fail - " + err;
                }

            }
        });
        
        const accountListingForm = document.getElementById('account-listing-form');
        accountListingForm.addEventListener('submit', async(e) => {            
            e.preventDefault();
            const formData = new FormData(accountListingForm);
            const body = Object.fromEntries(formData.entries());
            await renderAccoutListingTable(body);
        });
        
        const btnDownloadAccountList = document.getElementById('btn-download-account-list');
        btnDownloadAccountList.addEventListener('click', async(e) => {
            const url = `${API_BASE}/enterprise301.php?endpoint=download_enterprise_acc`;
            const brn = document.getElementById('brn').value;
            btnDownloadAccountList.innerHTML = "Downloading...";

            fetch(url, {
                method: "POST",
                body: JSON.stringify({
                    brn: brn // Replace with your actual variable or string
                }),
                credentials: "include"
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json(); // Parse JSON response from PHP
            })
            .then(data => {
                // SUCCESS: Executed when the fetch completely finishes                    
                // Show the download link or success message
                if (data.success) {
                    // console.log(`${API_BASE}/download-blacklist.php?file=${data.response}`);
                    window.location.href = `${API_BASE}/download-blacklist.php?file=${data.response}`;
                    alert("Download Complete");
                }
                else {
                    if ( data.response.error_code == 2) {
                        document.getElementById("expire-container").style.display = "block";
                        //access token expire;
                        setTimeout(function(){
                            document.getElementById("expire-container").style.display = "none";
                            window.location.href="/ccnb2/login?msg=Access token expired";
                        }, 3000);
                    }
                    alert("Download failed: "  + data.response.error_description);

                }
            })

            .catch(error => {
                // ERROR: Executed if the network fails or PHP returns an error
                console.error("Fetch failed:", error);
                alert("Fetch failed:", error);
            })
            .finally( () => {
                btnDownloadAccountList.innerHTML = "Download Account List";
            });
        });
    }, 1000);

    return html
};