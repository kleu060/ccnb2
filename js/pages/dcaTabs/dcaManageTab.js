// Page 602, DCA > Manage
import { renderDcaManageTable, renderDcaDispatchTable, renerAssignedDcaTable } from "./components/functions.js";
import * as bootstrap from 'bootstrap';
import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';

export async function renderDcaManageTab() {

    const html = `
        <div class="tab-pane fade" id="dca-manage-tab" role="tabpanel" aria-labelledby="dca-manage-tab">
            <h1>Manage</h1>
            <div class="card mb-2" id="dca-manage-main-container">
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
                <div class="modal-dialog" role="document">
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

            <div class="card bg-light-grey-2" id="dispatch-campaign-container">
                <div class="card-body">
                    <h1>Manual Dispatch</h1>
                    <form id="dispatch-campaign-form">
                        <div class="row mb-1">
                            <div class="col-3">
                                <div class="field-group">
                                    <label>Campaign ID</label>
                                    <input type="text" id="dcs-patch-campaign-id" name="campaign-id" value="400105">
                                </div>
                            </div>

                            <div class="col-3">
                                <div class="field-group">
                                    <label>Name</label>
                                    <input type="text" id="dcs-dispatch-name" name="name" value="MASS WRITTEN OFF">
                                </div>
                            </div>

                            <div class="col-3">
                                <div class="field-group">
                                    <label>Record Count</label>
                                    <input type="text" id="dcs-dispatch-record-count" name="record-count" value="2406">
                                </div>
                            </div>
                        </div>
                        <div class="row mb-1">
                            <div class="col-3">
                                <div class="field-group">
                                    <label>Weight</label>
                                    <input type="text" id="dcs-dispatch-weight" name="weight" value="">
                                </div>
                            </div>
                            <div class="col-3">
                                <button id="dis-dispatch-refresh" type="button" class="btn btn-primary">Refresh</button>
                            </div>
                        </div>
                        <div class="row mb-1">
                            <div class="">
                                <label>Group</label>
                                <span>DCA Group SPDCA</span>
                            </div>
                        </div>
                        <div class="row">
                            <table id="dca-dispatch-table">
                                <thead>
                                    <tr id="dca-dispatch-header"></tr>
                                </thead>
                                <tbody></tbody>
                                <tfoot>
                                <tr>
                                    <th></th>
                                    <th></th>
                                    <th style="font-weight:bold;">Total Weight:</th>
                                    <th id="total-weight-cell" style="font-weight:bold;">6</th>
                                    <th></th>
                                </tr>
                            </tfoot>
                            </table>
                        </div>
                        <div class="row">
                            <div class="col">
                                <button type="button" class="btn btn-primary" id="btn-confirm-dispatch">Confirm Dispatch</button>
                                <button type="button" class="btn btn-secondary" id="btn-cancel-dispatch">Cancel</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>`;

    
    setTimeout(async function(){
        await renderDcaManageTable();
    
        const dcaManageTTable = document.getElementById('dca-manage-table');
        const dcaManageMainContainer = document.getElementById('dca-manage-main-container');
        const dispatchCampaignContainer = document.getElementById('dispatch-campaign-container');

        const assignedDcaModal = document.getElementById('assignedDcaModal');
        var assignedDcaModalBoostrap = new bootstrap.Modal(assignedDcaModal);
        
        dcaManageTTable.addEventListener("click", async(e) => {

            const btnAssignedDca = e.target.closest('.btn-assign-dca');
            if (btnAssignedDca) {

                const batchId = btnAssignedDca.dataset.batchId
                await renerAssignedDcaTable(batchId);

                assignedDcaModalBoostrap.show();
            }

            const btnDispatch = e.target.closest('.btn-dca-dispatch');
            if (btnDispatch) {
                
                renderDcaDispatchTable();
                dcaManageMainContainer.classList.add("d-none");
                dispatchCampaignContainer.classList.remove("d-none");
            }

            const btnDcaListBatchDownload = e.target.closest('.btn-dca-list-batch-download');
            if (btnDcaListBatchDownload) {
                const url = `${API_BASE}/dcaDispatchManage.php?endpoint=dca_batch_download`;
                const batchId = btnDcaListBatchDownload.dataset.batchId;
                btnDcaListBatchDownload.innerHTML = "Downloading...";

                fetch(url, {
                    method: "POST",
                    body: JSON.stringify({
                        batchId: batchId // Replace with your actual variable or string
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
                    btnDcaListBatchDownload.innerHTML = "Download";
                });

            }
        })

        const btnCancelDispatch = document.getElementById('btn-cancel-dispatch');
        btnCancelDispatch.addEventListener("click", (e) => {
            dcaManageMainContainer.classList.remove("d-none");
            dispatchCampaignContainer.classList.add("d-none");
        })


        
    }, 1000)


        
    return html;
}