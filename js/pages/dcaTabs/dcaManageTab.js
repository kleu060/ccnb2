// Page 602, DCA > Manage
import { renderDcaManageTable, renderDcaDispatchTable, renderAssignedDcaTable, renderManualDispatchTable, renderDispatchCampaignTable } from "./components/functions.js";
import * as bootstrap from 'bootstrap';
import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';

export async function renderDcaManageTab() {

    const html = `
        <div class="tab-pane fade" id="dca-manage-tab" role="tabpanel" aria-labelledby="dca-manage-tab">
            <div class="card mb-2" id="dca-manage-main-container">
                <div class="card-header">
                    <h1>Dispatched Batches</h1>
                </div>
                <div class="card-body">
                    <table id="dca-manage-table">
                        <thead>
                            <tr id="dca-manage-table-header"></tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>

            <div class="modal fade" id="assignedDcaModal" tabindex="-1" role="dialog" aria-labelledby="assignedDcaModal" aria-hidden="true">
                <div class="modal-dialog modal-lg" role="document">
                    <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" >Assigned DCA</h5>
                    </div>
                    <div class="modal-body">
                        <table id="assigned-dca-table">
                            <thead>
                                <tr id="assigned-dca-table"></tr>
                            </thead>
                            <tbody></tbody>
                        </table>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal" id="">Close</button>
                    </div>
                    </div>
                </div>
            </div>

            <div class="card" id="dispatch-campaign-container">
                <div class="card-body">
                    <h2>Manual Dispatch</h2>
                    <div class="row">
                        <div class="col">
                            <table id="manual-dispatch-table"></table>
                        </div>
                    </div>                    
                </div>
            </div>

            <div class="modal fade" id="dispatchCampaignModal" tabindex="-1" role="dialog" aria-labelledby="dispatchCampaignModal" aria-hidden="true">
                <div class="modal-dialog modal-lg" role="document">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" >Dispatch Campaign</h5>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-4">
                                    <div class="field-group-block">
                                        <label class="d-block">Campaign ID</label>
                                        <span class="fs-l fw-bold" id="manual-dispatch-campaign-id"></span>
                                    </div>
                                </div>
                                <div class="col-4">
                                    <div class="field-group-block">
                                        <label class="d-block">Name</label>
                                        <span class="fs-l fw-bold" id="manual-dispatch-campaign-name"></span>
                                    </div>
                                </div>
                                
                                <div class="col-4">
                                    <div class="field-group-block">
                                        <label class="d-block">Record Count</label>
                                        <span class="fs-l fw-bold" id="manual-dispatch-record-count"></span>
                                    </div>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col">
                                    <table id="dispatch-table">
                                        <thead</thead>
                                        <tbody></tbody>
                                        <tfoot>
                                            <tr>
                                                <th></th>
                                                <th>Total</th>
                                                <th>0</th>
                                                <th></th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer flex-column align-items-end"   >
                            <div>
                                <button type="button" id="btn-close-confirm-dispatch" class="btn btn-secondary me-2" data-bs-dismiss="modal" id="">Close</button>
                                <button type="button" class="btn btn-primary me-2" id="btn-confirm-dispatch" >Confirm Dispatch</button>
                            </div>
                            <div>
                                <div class="error-message" id="confirm-dca-dispatch-message"></div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>

            <div class="card mt-2" id="account-ptp-date-container">
                <div class="card-body">
                    <h2 class="mb-2">Account PTP Date</h2>
                    <form id="account-ptp-date-form">
                        <div class="row d-flex">
                            <div class="col-2">
                                Account Number
                            </div>
                            <div class="col-6">
                                <input type="text" id="input-account-ptp-date-account-number"></input>
                                <input type="submit" class="btn btn-primary"/>
                                <div class="error-message" id="account-ptp-date-form-message"></div>
                            </div>

                        </div>
                    </form>
                    <div id="update-account-ptp-container" class="d-none">
                        <hr />
                        <form id="update-ptp-end-date-form">
                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>Account Number</label>
                                </div>
                                <div class="col-6">
                                    <span class="" id="account-ptp-date-account-number"></span>
                                </div>
                            </div>
                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>Agency</label>
                                </div>
                                <div class="col-6">
                                    <span class="" id="account-ptp-date-agency"></span>
                                </div>
                            </div>
                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>Campaign</label>
                                </div>
                                <div class="col-6">
                                    <span class="" id="account-ptp-date-campaign"></span>
                                </div>
                            </div>

                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>Collection Amount</label>
                                </div>
                                <div class="col-6">
                                    <span class="" id="account-ptp-date-collection-amount"></span>
                                </div>
                            </div>

                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>Status</label>
                                </div>
                                <div class="col-6">
                                    <span class="" id="account-ptp-date-status"></span>
                                </div>
                            </div>

                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>Start Date</label>
                                </div>
                                <div class="col-6">
                                    <span class="" id="input-account-ptp-date-start-date"></span>
                                </div>
                            </div>

                            <div class="row mb-1">
                                <div class="col-2">
                                    <label>End Date</label>
                                </div>
                                <div class="col-2">
                                    <input type="date" class="form-control" id="input-account-ptp-date-end-date"></input>
                                </div>
                            </div>
                            
                            <div class="row mb-1 ">
                                <div class="col-6">
                                    <input type="submit" class="btn btn-primary" value="Update End Date"/>
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-6">
                                    <div class="error-message" id="update-ptp-date-message"></div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>`;

    
    setTimeout(async function(){
        await renderDcaManageTable();
        await renderManualDispatchTable();
    
        const dcaManageTTable = document.getElementById('dca-manage-table');
        const dcaManageMainContainer = document.getElementById('dca-manage-main-container');
        const dispatchCampaignContainer = document.getElementById('dispatch-campaign-container');


        

        const assignedDcaModal = document.getElementById('assignedDcaModal');
        var assignedDcaModalBoostrap = new bootstrap.Modal(assignedDcaModal);
        
        dcaManageTTable.addEventListener("click", async(e) => {

            const btnAssignedDca = e.target.closest('.btn-assign-dca');
            if (btnAssignedDca) {

                const scheduleId = btnAssignedDca.dataset.scheduleId
                await renderAssignedDcaTable(scheduleId);

                assignedDcaModalBoostrap.show();
            }

            const btnDispatch = e.target.closest('.btn-dca-dispatch');
            if (btnDispatch) {
                
                renderDcaDispatchTable();
                dcaManageMainContainer.classList.add("d-none");
                dispatchCampaignContainer.classList.remove("d-none");
            }

            const btnDcaListScheduleDownload = e.target.closest('.btn-dca-list-schedule-download');
            if (btnDcaListScheduleDownload) {
                const url = `${API_BASE}/dcaDispatchManage.php?endpoint=dca_schedule_download`;
                const scheduleId = btnDcaListScheduleDownload.dataset.scheduleId;
                btnDcaListScheduleDownload.disabled = true;
                btnDcaListScheduleDownload.innerHTML = `Downloading <img width="20px" height="20px" src="img/loading.gif"/>`;

                fetch(url, {
                    method: "POST",
                    body: JSON.stringify({
                        scheduleId: scheduleId // Replace with your actual variable or string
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
                    btnDcaListScheduleDownload.innerHTML = "Download";
                    btnDcaListScheduleDownload.disabled = false;
                });

            }
        })

        // const btnCancelDispatch = document.getElementById('btn-cancel-dispatch');
        // btnCancelDispatch.addEventListener("click", (e) => {
        //     dcaManageMainContainer.classList.remove("d-none");
        //     dispatchCampaignContainer.classList.add("d-none");
        // })


        const dispatchCampaignModal = document.getElementById('dispatchCampaignModal');
        var dispatchCampaignModalBoostrap = new bootstrap.Modal(dispatchCampaignModal);

        const manualDispatchTable = document.getElementById('manual-dispatch-table');
        manualDispatchTable.addEventListener('click', async(e) => {

            const btnDispatch = e.target.closest('.btn-dispatch');
            if ( btnDispatch ) {
                document.getElementById('confirm-dca-dispatch-message').innerHTML = "";
                const campaignId = btnDispatch.dataset.campaignId;

                document.getElementById('manual-dispatch-campaign-id').innerHTML = campaignId;
                
                await renderDispatchCampaignTable(campaignId);
                dispatchCampaignModalBoostrap.show();
            }
        });


        const accountPtpDateForm = document.getElementById('account-ptp-date-form');
        accountPtpDateForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            document.getElementById('update-account-ptp-container').classList.add("d-none");
            document.getElementById('account-ptp-date-form-message').innerHTML = "";

            let type = "Dunning";
            let bodyMapping = {
                type
            };
            const urlMapping = `${API_BASE}/getMapping.php`;
            const dunningJson  = await fetchAPI(urlMapping, bodyMapping);
            const statusMapping  = dunningJson.Campaign.Collection.Status;

            const url = `${API_BASE}/dcaDispatchManage.php?endpoint=view_ptp_info`;
            const accCode = document.getElementById('input-account-ptp-date-account-number').value;
            let body = {
                accCode
            };

            const result = await fetchAPI(url, body);
            try {
                if ( result.success == true ) {
                    const response = JSON.parse(result.response);

                    const obj = Object.values(statusMapping).find(s => s.ID === Number(response.status_id));
                    const display = obj ? obj.DISPLAY : (response.status_id ?? "1");
                
                    document.getElementById('account-ptp-date-account-number').innerHTML = response.acc_code;
                    document.getElementById('account-ptp-date-agency').innerHTML = response.dca_code;
                    document.getElementById('account-ptp-date-campaign').innerHTML = response.campaign_name;
                    document.getElementById('account-ptp-date-collection-amount').innerHTML = response.debt;
                    document.getElementById('account-ptp-date-status').innerHTML = display;
                    document.getElementById('input-account-ptp-date-start-date').innerHTML = response.start_date;
                    document.getElementById('input-account-ptp-date-end-date').value = response.end_date;
                        
                    document.getElementById('update-account-ptp-container').classList.remove("d-none");
                }
                else {
                    const response = JSON.parse(result.response);
                    document.getElementById('account-ptp-date-form-message').innerHTML = "Search Account Code fail - " + response.error_code + " " + response.error_description;
                }
            }
            catch ( err ) {
                document.getElementById('edit-brn-message').innerHTML = "Update BRN fail - " + err;
            }
        });

        const updatePtpEndDateForm = document.getElementById('update-ptp-end-date-form');
        updatePtpEndDateForm.addEventListener('submit', async(e) => {

            e.preventDefault();
            document.getElementById('update-ptp-date-message').innerHTML = "";

            const accCode = document.getElementById('account-ptp-date-account-number').innerHTML;
            const ptpDate = document.getElementById('input-account-ptp-date-end-date').value;
            let body = {
                accCode, ptpDate
            };

            const url = `${API_BASE}/dcaDispatchManage.php?endpoint=update_ptp_info`;
            const result = await fetchAPI(url, body);
            try {
                if ( result.success == true ) {
                    const response = JSON.parse(result.response);

                    document.getElementById('update-ptp-date-message').innerHTML = "Update PTP info Success";
                        

                }
                else {
                    const response = JSON.parse(result.response);
                    document.getElementById('update-ptp-date-message').innerHTML = "Update PTP info fail - " + response.error_code + " " + response.error_description;
                }
            }
            catch ( err ) {
                document.getElementById('update-ptp-date-message').innerHTML = "Update PTP info - " + err;
            }
        });

        const btnConfirmDispatch = document.getElementById('btn-confirm-dispatch');
        btnConfirmDispatch.addEventListener('click', async(e) => {
            if ( confirm("Confirm Dispatch?") ){
                const closeBtn = document.getElementById('btn-close-confirm-dispatch');
                document.getElementById('confirm-dca-dispatch-message').innerHtml = "";
                const rows = document.querySelectorAll("#dispatch-table tbody tr");

                // btnConfirmDispatch.innerHTML = `Dispatching <img width="20px" height="20px" src="img/loading.gif"/>`;

                let body = {
                    campaign_id: document.getElementById('manual-dispatch-campaign-id').innerHTML,
                    dca_list: []   
                }

                rows.forEach(row => {
                    
                    const dcaData = {
                        dca_id: row.querySelector(".dca_id").innerHTML,
                        allocation: row.querySelector(".input-weight").value,
                    };
                    body.dca_list.push(dcaData);
                    
                });

                const url = `${API_BASE}/dcaDispatchManage.php?endpoint=submit_manual_dispatch`;
                try {
                    const result = await fetchAPI(url, body);
                    if (result.success == true) {
                        
                        const response = JSON.parse(result.response);
                        if (response.error_code == 0 ) {
                            document.getElementById('confirm-dca-dispatch-message').innerHTML = "DCA Dispatch success";
                            // await loadDispatchTable();
                            
                            btnConfirmDispatch.disabled = true; // Prevent duplicate clicks during countdown

                            let secondsLeft = 3;
                            closeBtn.textContent = `Close (${secondsLeft}s)`;

                            const countdownInterval = setInterval(() => {
                                secondsLeft--;
                                if (secondsLeft > 0) {
                                    closeBtn.textContent = `Close (${secondsLeft}s)`;
                                } else {
                                    clearInterval(countdownInterval);
                                    dispatchCampaignModalBoostrap.hide();
                                    
                                    // Reset button states for the next time the modal opens
                                    closeBtn.textContent = "Close";
                                    btnConfirmDispatch.disabled = false;
                                }
                            }, 1000);


                        }
                        else {
                            document.getElementById('confirm-dca-dispatch-message').innerHTML = "DCA Dispatch failed - " + response.error_description;
                        }
                    }
                    else {
                        const response = JSON.parse(result.response);
                        document.getElementById('confirm-dca-dispatch-message').innerHTML = "DCA Dispatch - " + response.error_description;
                    }
                }
                catch (error) {
                    document.getElementById('confirm-dca-dispatch-message').innerHTML = "DCA Dispatch - " + error;
                }
                // btnConfirmDispatch.innerHTML = `Confirm Dispatch`;
                // btnConfirmDispatch.disabled = false;
            }
        });
        
    }, 1000)


        
    return html;
}