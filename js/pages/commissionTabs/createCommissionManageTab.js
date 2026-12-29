// Page 802, Commission > Manage

import { loadCommissionManageTable, loadCommissionManageTeamBonusTable } from './functions/functions.js';

import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';

export async function renderCommissionManageTab(activeTab) {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1; // getMonth() is 0-indexed (0-11)
    let yearOptions = '';

    // Loop from 2000 to the current year
    for (let year = 2000; year <= currentYear; year++) {
        // Option: Select the current year by default, or change to a specific year if needed
        const isSelected = year === currentYear ? 'selected' : '';
        yearOptions += `<option value="${year}" ${isSelected}>${year}</option>`;
    }

    // Generate Month Options (January to December)
    const monthNames = [
        "January", "February", "March", "April", "May", "June", 
        "July", "August", "September", "October", "November", "December"
    ];
    
    const monthOptions = monthNames.map((monthName, index) => {
        const monthValue = index + 1; // 1-12
        const isSelected = monthValue === currentMonth ? 'selected' : '';
        return `<option value="${monthValue}" ${isSelected}>${monthName}</option>`;
    }).join('');

    const html =  `
        <div class="tab-pane fade ${activeTab === 'manage' ? 'show active' : ''}" id="commission-manage-tab" role="tabpanel" aria-labelledby="commission-manage-tab">
            <div class="container-fluid">
                <section id="commission-manage-section">
                    <div class="card mb-2">
                        <div class="card-body">
                            <div class="mb-2">
                                <h2>Internal Commission Table</h2>
                                <form id="commission-manage-search-form">
                                    <div class="form-group">
                                        <label class="col-1">Select Year</label>
                                        <select name="sel-year" id="sel-year">
                                            ${yearOptions}
                                        </select>  
                                    </div>
                                    <div class="form-group">
                                        <label class="col-1" for="sel-month">Select Month</label>
                                        <select name="sel-month" id="sel-month">
                                            ${monthOptions}
                                        </select>  
                                        <button id="btn-submit-commission-manage-search-form" class="btn btn-primary">Submit</button>

                                    </div>
                                </form>
                            </div>
                            
                        </div>
                    </div>

                    <div class="card d-none" id="commission-manage-table-container">
                        <div class="card-body">
                            <div class="row mb-2">
                                <div class="col-12">
                                    <table id="commission-manage-table">
                                        <thead></thead>
                                        <tbody></tbody>
                                    </table>
                                </div>
                            </div>


                            <hr />

                            <div>
                                <div class="d-flex">
                                    <h2 class="me-2">Team Bonus</h2>
                                    <div class="d-flex">
                                        <button class="btn btn-primary" id="btn-download-team-member">Download Team Member</button>
                                        <div class="ms-1 error-message" id="download-team-member-message"></div>
                                    </div>
                                </div>
                                <table id="commission-manage-team-bonus-table">
                                    <thead></thead>
                                    <tbody></tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>
                
            </div>
        </div>
`;

    setTimeout(async function(){

        const commissionManageSearchForm = document.getElementById('commission-manage-search-form');
        commissionManageSearchForm.addEventListener('submit', async(e) => {
            e.preventDefault();

            const year = document.getElementById('sel-year').value;
            const month = document.getElementById('sel-month').value;
            document.getElementById('commission-manage-table-container').classList.remove("d-none");

            await loadCommissionManageTable(year, month);
            await loadCommissionManageTeamBonusTable(year, month);



        });

        const commissionManageTable = document.getElementById('commission-manage-table');
        commissionManageTable.addEventListener('click', (e) => {
            const btnDownladAcctList = e.target.closest('.btn-downlad-acct-list');
            if (btnDownladAcctList) {
                btnDownladAcctList.innerHTML = "Downloading ACCT List...";
                btnDownladAcctList.disabled = true;

                const agentId = btnDownladAcctList.dataset.agentId;
                const url = `${API_BASE}/commissionManage.php?endpoint=download_account_list_for_agent`;
            fetch(url, {
                method: "POST",
                body: JSON.stringify({
                    agentId: agentId, // Replace with your actual variable or string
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
                btnDownladAcctList.innerHTML = "Download ACCT List";
                btnDownladAcctList.disabled = false;
            });


            }
        });


        const downloadCommissionSummary = document.getElementById('download-commission-summary');
        downloadCommissionSummary.addEventListener('click', async(e) => {
            downloadCommissionSummary.innerHTML = "Downloading Commission Summary...";
            downloadCommissionSummary.disabled = true;

            const year = document.getElementById('sel-year').value;
            const month = document.getElementById('sel-month').value;

            const url = `${API_BASE}/commissionManage.php?endpoint=download_commission_summary`;
            fetch(url, {
                method: "POST",
                body: JSON.stringify({
                    year: year, // Replace with your actual variable or string
                    month: month // Replace with your actual variable or string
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
                downloadCommissionSummary.innerHTML = "Download Commission Summary";
                downloadCommissionSummary.disabled = false;
            });

        });


        const btnDownloadTeamMember = document.getElementById('btn-download-team-member');
        btnDownloadTeamMember.addEventListener('click', async(e) => {
            // download_team_member
            btnDownloadTeamMember.innerHTML = "Downloading Team Member...";
            btnDownloadTeamMember.disabled = true;
            const year = document.getElementById('sel-year').value;
            const month = document.getElementById('sel-month').value;

            const url = `${API_BASE}/commissionManage.php?endpoint=download_team_member`;
            fetch(url, {
                method: "POST",
                body: JSON.stringify({
                    year: year, // Replace with your actual variable or string
                    month: month // Replace with your actual variable or string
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
                btnDownloadTeamMember.innerHTML = "Download Team Member";
                btnDownloadTeamMember.disabled = false;
            });

        })


    },500);

    return html;
}
