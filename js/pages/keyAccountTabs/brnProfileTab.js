// Page 303
import * as bootstrap from 'bootstrap'; // Add this at the top

import { renderDistributionProfileTable }  from './functions/functions.js';

import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';


import { renderEditDistributionProfileModal } from './components/updateDistributionProfileModal.js'

export async function renderbrnProfileTab() {
    let camOptions;
    const url = `${API_BASE}/enterprise301.php?endpoint=list_credit_account_manager`;
    const responseJson = await fetchAPI(url);
    if ( responseJson.success == true ) {
        const response = JSON.parse(responseJson.response);
        
        camOptions = Object.values(response.list).map(cam => `
            <option value="${cam.cam_id}">${cam.name}</option>
        `).join('');
    }   
    else {
        console.error("Failed to fetch PIC data");
    }

    

    const html =  `
        <div class="tab-pane fade" id="brn-profile-tab" role="tabpanel" aria-labelledby="brn-profile-tab">
            <div class="container-fluid">
                <h1>BRN Profile</h1>
                <div class="row mb-2">
                    <div class="col-12 mb-2">
                        <form id="brn-profile-form" class="d-flex align-items-top">
                            <div class="me-2 mb-1">
                                <label>Enter BRN:</label>
                                <input type="text" name="brn-profile-brn" id="brn-profile-brn" value=""></input>
                            </div>
                            <div>
                                <button type="submit" id="btn-brn-profile-form-submit" class="btn btn-primary">View</button>
                            </div>

                        </form>
                        <div class="error-message" id="brn-profile-form-message"></div>

                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-primary" id="btn-add-brn-profile">Add New BRN</button>
                        <button class="btn btn-primary" id="btn-export-brn-list">Export BRN List</button>
                        <button class="btn btn-primary" id="btn-export-distribution-profile">Export Distribution Profile</button>
                    </div>
                </div>

                <div class="row d-none" id="brn-profile-not-found-container">
                    div class="col-12">
                        <div class="card ">
                            <div class="card-body">
                                BRN Profile not found
                            </div>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-12">
                        <div class="card ">
                            <div class="card-body">
                                <div id="add-brn-container" class="col-6 d-none">
                                    <form id="add-brn-form">
                                        <div class="mb-1 field-group">
                                            <label>BRN</label>
                                            <input type="text" name="brn" id="add-brn-brn"/>
                                        </div>
                                        <div class="mb-1 field-group">
                                            <label>Company Name</label>
                                            <input type="text" name="company_name" id="add-brn-company-name"/>
                                        </div>
                                        <div class="mb-1 field-group">
                                            <label>Credit Account Mgr</label>
                                            <select name="cam_id" id="add-brn-cam-id" class="form-select-sm">
                                                ${camOptions}
                                            </select>
                                        </div>
                                        <div class="error-message" id="add-brn-message"></div>
                                        <div>
                                            <button class="btn btn-primary" id="btn-add-brn-profile-confirm">Add</button>
                                        </div>
                                    </form>
                                </div>
                                
                                <div id="update-brn-profile-container" class="col-6 d-none">
                                    <h3>Edit BRN</h3>
                                    
                                    <form id="edit-brn-form">
                                        <input type="hidden" id="edit-brn-id" name="brn_id" value=""/>
                                        <input type="hidden" id="edit-brn-hidden" name="edit-brn-hidden" value=""/>
                                        <div class="mb-1 field-group">
                                            <label>BRN</label>
                                            <input type="text" id="edit-brn" name="brn"/>
                                        </div>

                                        <div class="mb-1 field-group">
                                            <label>Company Name</label>
                                            <input type="text" id="edit-company-name" name="company_name"/>
                                        </div>

                                        <div class="mb-1 field-group">
                                            <label>Credit Account Mgr</label>
                                            <select name="cam_id" id="edit-credit-account-mgr" class="form-select-sm">
                                                ${camOptions}
                                            </select>
                                        </div>

                                        <div class="mb-1 field-group">
                                            <label>CAM Email</label>
                                            <div id="edit-cam-email"></div>
                                        </div>

                                        <div class="mb-1 field-group">
                                            <label>CAM Phone</label>
                                            <div id="edit-cam-phone"></div>
                                        </div>

                                        <div class="mb-1 field-group">
                                            <label>Updated By</label>
                                            <div id="edit-updated-by"></div>
                                        </div>

                                        <div class="mb-1 field-group">
                                            <label>Updated Date</label>
                                            <div id="edit-update-date"></div>
                                        </div>
                                        <div class="error-message" id="edit-brn-message"></div>
                                        <div>
                                            <button type="submit" class="btn btn-primary" id="btn-update-brn-profile">Update</button>
                                        </div>
                                    </form>
                                </div>

                                <div id="distribution-profile-container" class="d-none mt-2">
                                    <h3>Distribution Profile</h3>
                                    <table id="distribution-profile-table">

                                    </table>
                                    <button class="btn btn-primary" id="btn-add-distribution-profile">Add Distribution Profile</button>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            `+ await renderEditDistributionProfileModal() + `
        </div>
        
        `;

        setTimeout(async function(){

            const brnProfileForm = document.getElementById('brn-profile-form');
            
            const updateBrnProfileContainer = document.getElementById('update-brn-profile-container');
            const distributionProfileContainer = document.getElementById('distribution-profile-container');

            brnProfileForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                document.getElementById('brn-profile-form-message').innerHTML = "";
                addBrnContainer.classList.add('d-none');
                updateBrnProfileContainer.classList.add("d-none");
                distributionProfileContainer.classList.add("d-none");

                const brn = document.getElementById('brn-profile-brn').value;
                let body = {
                    brn
                };
                const url = `${API_BASE}/enterprise301.php?endpoint=get_brn_and_dist_info`;
                
                try {
                    const result  = await fetchAPI(url, body);

                    if ( result.success == true ) {

                        console.log("show updateBrnProfileContainer");
                        const response = JSON.parse(result.response);
                        const brnInfo = response.brninfo;

                        if ( ! brnInfo.id ) {
                            document.getElementById('brn-profile-form-message').innerHTML = "BRN Profile Not Found";
                        }
                        else {

                            document.getElementById('edit-brn-id').value = brnInfo.id;
                            document.getElementById('edit-brn').value = brnInfo.brn;
                            document.getElementById('edit-brn-hidden').value = brnInfo.brn;
                            document.getElementById('edit-credit-account-mgr').value = brnInfo.cam_id;
                            document.getElementById('edit-company-name').value = brnInfo.company_name;
                            document.getElementById('edit-cam-email').innerHTML = brnInfo.cam_email;
                            document.getElementById('edit-cam-phone').innerHTML = brnInfo.cam_phone;
                            document.getElementById('edit-updated-by').innerHTML = brnInfo.updated_by;
                            document.getElementById('edit-update-date').innerHTML = brnInfo.update_date;

                            console.log(response.distinfo);
                            await renderDistributionProfileTable(response.distinfo);
                            addBrnContainer.classList.add('d-none');
                            updateBrnProfileContainer.classList.remove("d-none");
                            distributionProfileContainer.classList.remove("d-none");
                        }
                    }
                }
                catch ( err ) {
                    document.getElementById('brn-profile-form-message').innerHTML = err;
                }

                
            });
            
            const addBrnContainer = document.getElementById('add-brn-container');
            const btnAddBrnProfile  = document.getElementById('btn-add-brn-profile');
            btnAddBrnProfile.addEventListener("click", async function(){
                console.log('btnAddBrnProfile click');
    
                document.getElementById('add-brn-brn').value = "";
                document.getElementById('add-brn-company-name').value = "";
                document.getElementById('add-brn-cam-id').value = "";

                addBrnContainer.classList.remove('d-none');
                updateBrnProfileContainer.classList.add("d-none");
                distributionProfileContainer.classList.add("d-none");
                // await renderDistributionProfileTable();
            });



            const distributionProfileTable = document.getElementById('distribution-profile-table');
            if (distributionProfileTable) {
                distributionProfileTable.addEventListener('click', async(e) => {

                    console.log("distributionProfileTable click " + e.target.classList.value);
                    const editBtn = e.target.closest('.btn-edit-distribution-profile');
                    if (editBtn) {


                        const modalElement = document.getElementById("edit-distribution-profile-modal");
                        const editDistributionProfileModal = new bootstrap.Modal(modalElement);

                        document.getElementById('update-distribution-profile-message').innerHTML = "";
                        document.getElementById('distribution-profile-modal-heading').innerHTML = "Update Distribution Profile";
                        document.getElementById('edit-dist-action').value = "edit";
                        document.getElementById('edit-dist-id').value = editBtn.dataset.distId;
                        document.getElementById('edit-dist-sam-id').value = editBtn.dataset.samId;
                        document.getElementById('edit-dist-company-name').value = editBtn.dataset.companyName;
                        document.getElementById('edit-dist-payment-id').value = editBtn.dataset.paymentTypeId;
                        document.getElementById('edit-dist-payment-center-id').value = editBtn.dataset.paymentCenterId;
                        document.getElementById('edit-dist-language-id').value = editBtn.dataset.languageId;
                        document.getElementById('edit-dist-ext-data-id').value = editBtn.dataset.extDataId;
                        document.getElementById('edit-dist-frequency-id').value = editBtn.dataset.frequencyId;
                        document.getElementById('edit-dist-contact').value = editBtn.dataset.contact;
                        document.getElementById('edit-dist-email').value = editBtn.dataset.email;

                        console.log("btn-edit-distribution-profile click");
                        editDistributionProfileModal.show();
                    }

                });
            }

            const btnAddDistributionProfile = document.getElementById('btn-add-distribution-profile');
            btnAddDistributionProfile.addEventListener('click', (e) => {
                const modalElement = document.getElementById("edit-distribution-profile-modal");
                const editDistributionProfileModal = new bootstrap.Modal(modalElement);

                document.getElementById('update-distribution-profile-message').innerHTML = "";
                document.getElementById('distribution-profile-modal-heading').innerHTML = "Add Distribution Profile";

                document.getElementById('edit-dist-action').value = "add";
                document.getElementById('edit-dist-brn-id').value = document.getElementById('edit-brn-id').value;
                document.getElementById('edit-dist-sam-id').value = "";
                document.getElementById('edit-dist-company-name').value = "";
                document.getElementById('edit-dist-payment-id').value = "";
                document.getElementById('edit-dist-payment-center-id').value = "";
                document.getElementById('edit-dist-language-id').value = "";
                document.getElementById('edit-dist-ext-data-id').value = "";
                document.getElementById('edit-dist-frequency-id').value = "";
                document.getElementById('edit-dist-contact').value = "";
                document.getElementById('edit-dist-email').value = "";

                editDistributionProfileModal.show();
            });



            const updateDistributionProfileForm = document.getElementById('update-distribution-profile-form');
            updateDistributionProfileForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const formData = new FormData(updateDistributionProfileForm);
                const body = Object.fromEntries(formData.entries());
                let url;
                let action;
                const currentAction = body.action; 
                
                if ( currentAction == "edit" ) {
                    url = `${API_BASE}/enterprise301.php?endpoint=update_dist_info`;
                    action = "Edit";
                }
                else {  // add
                    url = `${API_BASE}/enterprise301.php?endpoint=add_dist_info`;
                    action = "Add";
                }

                try {
                    const result = await fetchAPI(url, body);

                    if ( result.success == true ) {
                        const response = JSON.parse(result.response);
                        if ( response.error_code == 0) {
                            document.getElementById('update-distribution-profile-message').innerHTML = action +" distribution profile success";

                            const url = `${API_BASE}/enterprise301.php?endpoint=get_brn_and_dist_info`;

                            const brn = document.getElementById('edit-brn-hidden').value;
                            let body = {
                                brn
                            };
                            const result  = await fetchAPI(url, body);
                            const response = JSON.parse(result.response);
                            await renderDistributionProfileTable(response.distinfo);
                        }
                        else {
                            document.getElementById('update-distribution-profile-message').innerHTML =  action +" distribution profile fail - " + response.error_code + " " + response.error_description;
                        }
                    }
                    else {
                        const response = JSON.parse(result.response);
                        document.getElementById('update-distribution-profile-message').innerHTML =  action +" distribution profile fail - " + response.error_code + " " + response.error_description;
                    }
                }
                catch ( err ) {
                    document.getElementById('update-distribution-profile-message').innerHTML =  action +" distribution profile fail - " + err;
                }
            });

            const addBrnForm = document.getElementById('add-brn-form');
            addBrnForm.addEventListener('submit', async(e) => {
                e.preventDefault();
                const formData = new FormData(addBrnForm);
                const body = Object.fromEntries(formData.entries());
                const url = `${API_BASE}/enterprise301.php?endpoint=add_brn_info`;

                try {
                    const result = await fetchAPI(url, body);

                    if ( result.success == true ) {
                        const response = JSON.parse(result.response);
                        if ( response.error_code == 0) {
                            document.getElementById('add-brn-message').innerHTML = "Add BRN success";
                        }
                        else {
                            document.getElementById('add-brn-message').innerHTML = "Add BRN fail - " + response.error_code + " " + response.error_description;
                        }
                    }
                    else {
                        const response = JSON.parse(result.response);
                        document.getElementById('add-brn-message').innerHTML = "Add BRN fail - " + response.error_code + " " + response.error_description;
                    }
                }
                catch ( err ) {
                    document.getElementById('edit-brn-message').innerHTML = "Add BRN fail - " + err;
                }
            })

            const editBrnForm = document.getElementById('edit-brn-form');
            editBrnForm.addEventListener('submit', async(e) => {
                e.preventDefault();

                const formData = new FormData(editBrnForm);
                const body = Object.fromEntries(formData.entries());
                const url = `${API_BASE}/enterprise301.php?endpoint=update_brn_info`;
                const result = await fetchAPI(url, body);

                try {
                    if ( result.success == true ) {
                        const response = JSON.parse(result.response);
                        if ( response.error_code == 0) {
                            document.getElementById('edit-brn-message').innerHTML = "Update BRN success";
                            document.getElementById('edit-brn-hidden').value = document.getElementById('edit-brn');
                        }
                        else {
                            document.getElementById('edit-brn-message').innerHTML = "Update BRN fail - " + response.error_code + " " + response.error_description;
                        }
                    }
                    else {
                        const response = JSON.parse(result.response);
                        document.getElementById('edit-brn-message').innerHTML = "Update BRN fail - " + response.error_code + " " + response.error_description;
                    }
                }
                catch ( err ) {
                    document.getElementById('edit-brn-message').innerHTML = "Update BRN fail - " + err;
                }

            });

            const btnExportBrnList = document.getElementById('btn-export-brn-list');
            btnExportBrnList.addEventListener('click', (e) => {
                btnExportBrnList.innerHTML = "Exporting...";
                const url = `${API_BASE}/enterprise301.php?endpoint=download_enterprise_brn_list`;
                fetch(url, {
                    method: "POST",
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
                    btnExportBrnList.innerHTML = "Export Distribution Profile";
                });
            });

            const btnExportDistributionProfile = document.getElementById('btn-export-distribution-profile');
            btnExportDistributionProfile.addEventListener('click', (e) => {
                btnExportDistributionProfile.innerHTML = "Exporting...";
                const url = `${API_BASE}/enterprise301.php?endpoint=download_enterprise_distribution_list`;
                fetch(url, {
                    method: "POST",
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
                    btnExportDistributionProfile.innerHTML = "Export Distribution Profile";
                });
            });
        }, 500);

    return html;

}