// page 304 Key Account > PIC
import * as bootstrap from 'bootstrap'; // Add this at the top

import { renderPicTable, renderPicSalesAccountTable }  from './functions/functions.js';
import { renderPicModal }  from './components/picModal.js';


import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';

export async function renderPicTab() {

    const html = `
        <div class="tab-pane fade" id="pic-tab" role="tabpanel" aria-labelledby="pic-tab">
            <div class="container-fluid">
                <h1>PIC</h1>
                <div class="card">
                    <div class="card-body">
                        <div class="row mb-2">
                            <div class="col-12 mb-2">
                                <div class="me-2">
                                    <label class="me-2">Credit Account Manager</label>
                                    <button type="button" id="btn-pic-add-new" class="btn btn-primary">Add New</button>
                                </div>                        
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">

                                        
                                <div id="pic-table-container">
                                    <table id="pic-table">
                                        <thead >
                                            <tr id="pic-header"></tr>
                                        </thead>
                                        <tbody></tbody>
                                    </table>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <div class="card mt-2">
                    <div class="card-body">
                        <div class="row mb-2">
                            <div class="col-12 mb-2">
                                <div class="me-2">
                                    <label class="me-2">Sales Account Manager</label>
                                    <button type="button" id="btn-pic-sales-account-add-new" class="btn btn-primary">Add New</button>
                                </div>                        
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-12">
                                <div id="pic-sales-account-table-container">
                                    <table id="pic-sales-account-table">
                                        <thead >
                                            <tr id="pic-sales-account-table-header"></tr>
                                        </thead>
                                        <tbody></tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            ` + await renderPicModal()+ `
        </div>
    `;



    setTimeout(async function(){
        await renderPicTable();
        await renderPicSalesAccountTable();

        const picModalElement = document.getElementById("pic-modal");
        const picModal = new bootstrap.Modal(picModalElement);

        const btnPicAddNew = document.getElementById('btn-pic-add-new');
        btnPicAddNew.addEventListener("click", async(e) => {
            document.getElementById('pic-modal-message').innerHTML = "";
            document.getElementById('pic-modal-title').innerHTML = "Add Credit Account";
            document.getElementById('pic-form-action').value = "add-credit-account";

            picModal.show();
        });

        const btnPicSalesAccountAddNew = document.getElementById('btn-pic-sales-account-add-new');
        btnPicSalesAccountAddNew.addEventListener("click", async(e) => {
            document.getElementById('pic-modal-message').innerHTML = "";
            document.getElementById('pic-modal-title').innerHTML = "Add Sales Manager";
            document.getElementById('pic-form-action').value = "add-sales-manager";

            document.getElementById('pic-entity-id').value = "";
            document.getElementById('pic-form-name').value = "";
            document.getElementById('pic-form-full-name').value = "";
            document.getElementById('pic-form-email').value = "";
            document.getElementById('pic-form-phone').value = "";

            picModal.show();
        });


        const picTable = document.getElementById('pic-table');
        picTable.addEventListener("click", async(e) => {
            const editCamBtn = e.target.closest('.btn-edit-cam');
            if (editCamBtn) {
                document.getElementById('pic-modal-message').innerHTML = "";
                document.getElementById('pic-modal-title').innerHTML = "Edit Credit Manager";
                document.getElementById('pic-form-action').value = "edit-credit-account";

                document.getElementById('pic-entity-id').value = editCamBtn.dataset.camId;
                document.getElementById('pic-form-name').value = editCamBtn.dataset.camName;
                document.getElementById('pic-form-full-name').value = editCamBtn.dataset.camFullname;
                document.getElementById('pic-form-email').value = editCamBtn.dataset.camEmail;
                document.getElementById('pic-form-phone').value = editCamBtn.dataset.camPhone;
                picModal.show();
            }
        });

        const picSalesAccountTable = document.getElementById('pic-sales-account-table');
        picSalesAccountTable.addEventListener("click", async(e) => {
            const editPicSalesManagerBtn = e.target.closest('.btn-edit-sam');
            if (editPicSalesManagerBtn) {
                document.getElementById('pic-modal-message').innerHTML = "";
                document.getElementById('pic-modal-title').innerHTML = "Edit Sales manager";
                document.getElementById('pic-form-action').value = "edit-sales-manager";

                document.getElementById('pic-entity-id').value = editPicSalesManagerBtn.dataset.camId;
                document.getElementById('pic-form-name').value = editPicSalesManagerBtn.dataset.camName;
                document.getElementById('pic-form-full-name').value = editPicSalesManagerBtn.dataset.camFullname;
                document.getElementById('pic-form-email').value = editPicSalesManagerBtn.dataset.camEmail;
                document.getElementById('pic-form-phone').value = editPicSalesManagerBtn.dataset.camPhone;

                picModal.show();
            }
        });

        const picForm = document.getElementById('pic-form');
        picForm.addEventListener("submit", async(e) => {
            e.preventDefault();
            document.getElementById('pic-modal-message').innerHTML = "";
            let successMessage = "";
            let failMessage = "";
            try {
                const formData = new FormData(e.target);
                
                let data = Object.fromEntries(formData.entries());
                const action = data["pic_form_action"];
                let url ;

                if ( action == "add-credit-account") {
                    url = `${API_BASE}/enterprise301.php?endpoint=add_credit_account_manager`;
                    successMessage = "Add Credit Account Manager successfully.";
                    failMessage = "Add Credit Account Manager failed.";
                }
                else if ( action == "edit-credit-account" ) {
                    url = `${API_BASE}/enterprise301.php?endpoint=edit_credit_account_manager`;
                    successMessage = "Update Credit Account Manager successfully.";
                    failMessage = "Update Credit Account Manager failed.";
                }
                else if (action == "add-sales-manager" ){
                    url = `${API_BASE}/enterprise301.php?endpoint=add_sales_account_manager`;
                    successMessage = "Add Sales Account Manager successfully.";
                    failMessage = "Add Sales Account Manager failed.";
                }
                else if (action == "edit-sales-manager" ){
                    url = `${API_BASE}/enterprise301.php?endpoint=edit_sales_account_manager`;
                    successMessage = "Update Sales Account Manager successfully.";
                    failMessage = "Update Sales Account Manager failed.";
                }
                const result = await fetchAPI(url, data);
                if ( result.success == true ) {
                    const response = JSON.parse(result.response);
                    if ( response.error_code == 0 ) {
                        document.getElementById('pic-modal-message').innerHTML = successMessage;

                        if ( action == "add-credit-account" || action == "edit-credit-account" ){
                            await renderPicTable();
                            
                        }
                        else {
                            await renderPicSalesAccountTable();
                        }
                    }
                    else {
                        document.getElementById('pic-modal-message').innerHTML = failMessage + " - " + response.error_description;
                    }
                }
                else {
                    document.getElementById('pic-modal-message').innerHTML = failMessage + " - Server Error";
                }

            }
            catch (err) {
                document.getElementById('pic-modal-message').innerHTML = failMessage + " - " + err;
            }

        });
        

    }, 500);

    return html;
}
