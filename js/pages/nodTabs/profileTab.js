import * as bootstrap from 'bootstrap'; // Add this at the top
import { loadNodProfileTable } from "./functions/functions.js";

import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../../js/api/fetch-api.js';


export async function renderProfileTab() {

    let type = "NOD";
    let body = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const nodJson  = await fetchAPI(url, body);
    const nodStatusMapping  = nodJson.STATUS;
    let statusOptions = Object.values(nodStatusMapping).map(status => `
        <option value="${status.ID}">${status.DISPLAY}</option>
    `).join('');

    const html =  `
        <div class="tab-pane fade" id="nod-profile-tab" role="tabpanel" aria-labelledby="nod-profile-tab">
           <button class="btn btn-primary" id="btn-add-new-nod-profile">Add New</button>

           <div class="row">
                <div class="col-12">
                    <table id="nod-profile-table">
                        <thead></thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="modal" id="nod-profile-modal">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 id="nod-profile-modal-heading">Create Nod Profile</h2>
                    </div>
                    <div class="modal-body">
                        <form id='nod-form'>
                            <input type="hidden" id="nod-profile-solicitor-id" name="solicitor_id" value=""/>
                            <input type="hidden" id="nod-profile-form-action" name="nod-profile-form-action" value="add"/>
                            <div class="mb-1 field-group">
                                <label>Solicitor Code</label>
                                <input type="text" id="nod-profile-solicitor-code" name="solicitor_code">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Solictior Name</label>
                                <input type="text" id="nod-profile-solicitor-name" name="solicitor_name">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Solictior BRN</label>
                                <input type="text" id="nod-profile-solicitor-brn" name="solicitor_brn">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Contact</label>
                                <input type="text" id="nod-profile-contact" name="contact_name">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Contact phone 1</label>
                                <input type="text" id="nod-profile-contact-phone-1" name="contact_phone1">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Contact phone 2</label>
                                <input type="text" id="nod-profile-contact-phone-2" name="contact_phone2">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Fax</label>
                                <input type="text" id="nod-profile-fax" name="contact_fax">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Solicitor Email</label>
                                <input type="text" id="nod-profile-solicitor-email" name="contact_email">
                            </div>

                            <div class="mb-1 field-group">
                                <label>NOD Email</label>
                                <input type="text" id="nod-profile-nod-email" name="nod_email">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Solicitor Address</label>
                                <input type="text" id="nod-profile-solicitor-address" name="contact_address">
                            </div>

                            <div class="mb-1 field-group">
                                <label>Status</label>
                                <select id="nod-profile-status" name="status">
                                    ${statusOptions}
                                </select>
                            </div>
                            
                            <div class="mb-2 field-group">
                                <label>BG Expiry Date</label>
                                <input type="date" id="nod-profile-bg-expiry-date" name="bank_guarantee_end_date">
                            </div> 
                            <div class="error-message" id="nod-form-error-message"></div>

                            <div class="class="mb-1 field-group">
                                <button type="button" class="btn btn-secondary me-1" data-bs-dismiss="modal">Close</button>
                                <button type="submit" class="btn btn-primary">Submit</button>
                            </div>
                        </form>
                            
                    </div>
                    
                </div>
            </div>
        </div>

        `;


    setTimeout(async function(){
        await loadNodProfileTable();

        const btnAddNewNodProfile = document.getElementById('btn-add-new-nod-profile');
        const nodProfileTable = document.getElementById('nod-profile-table');
        const nodProfileModalElement = document.getElementById("nod-profile-modal");
        const nodProfileModal = new bootstrap.Modal(nodProfileModalElement);

        btnAddNewNodProfile.addEventListener('click', async(e) => {
            
            document.getElementById('nod-profile-modal-heading').innerHTML = "Create NOD Profile";
            document.getElementById('nod-profile-solicitor-id').value = "";
            document.getElementById('nod-profile-form-action').value = "add";
            document.getElementById("nod-form-error-message").innerHTML = "";

            document.getElementById('nod-profile-solicitor-code').value = "";
            document.getElementById('nod-profile-solicitor-name').value = "";
            document.getElementById('nod-profile-solicitor-brn').value = "";
            document.getElementById('nod-profile-contact').value = "";
            document.getElementById('nod-profile-contact-phone-1').value = "";
            document.getElementById('nod-profile-contact-phone-2').value = "";
            document.getElementById('nod-profile-fax').value = "";
            document.getElementById('nod-profile-solicitor-email').value = "";
            document.getElementById('nod-profile-nod-email').value = "";
            document.getElementById('nod-profile-solicitor-address').value = "";
            document.getElementById('nod-profile-status').value = "";
            document.getElementById('nod-profile-bg-expiry-date').value = "";
            nodProfileModal.show();
        });

        nodProfileTable.addEventListener('click', async(e) => {
            const btn = e.target.closest('.btn-edit-nod-profile');
            if (btn) {
                document.getElementById('nod-profile-modal-heading').innerHTML = "Edit NOD Profile";
                document.getElementById('nod-profile-form-action').value = "edit";
                document.getElementById("nod-form-error-message").innerHTML = "";
                
                let solicitorId = btn.dataset.solicitorId;
                let body = {
                    solicitorId
                };
                const url = `${API_BASE}/solicitorManage.php?endpoint=View_solicitor`;
                const result  = await fetchAPI(url, body);
                console.log(result);
                if ( result.success == true ) {
                    const response = JSON.parse(result.response);

                    document.getElementById('nod-profile-solicitor-id').value = response.solicitor_id;
                    document.getElementById('nod-profile-solicitor-code').value = response.solicitor_code;
                    document.getElementById('nod-profile-solicitor-name').value = response.solicitor_name;
                    document.getElementById('nod-profile-solicitor-brn').value = response.solicitor_brn;
                    document.getElementById('nod-profile-contact').value = response.contact_name;
                    document.getElementById('nod-profile-contact-phone-1').value = response.contact_phone1;
                    document.getElementById('nod-profile-contact-phone-2').value = response.contact_phone2;
                    document.getElementById('nod-profile-fax').value = response.contact_fax;
                    document.getElementById('nod-profile-solicitor-email').value = response.contact_email;
                    document.getElementById('nod-profile-nod-email').value = response.nod_email;
                    document.getElementById('nod-profile-solicitor-address').value = response.contact_address;
                    document.getElementById('nod-profile-status').value = response.status;
                    document.getElementById('nod-profile-bg-expiry-date').value = response.bank_guarantee_end_date;
                    
                }

                nodProfileModal.show();
            }
        });

        nodProfileModalElement.addEventListener('hide.bs.modal', async(e) => {
            await loadNodProfileTable();
        });

        const nodForm = document.getElementById('nod-form');
        nodForm.addEventListener('submit', async(e) => {
            e.preventDefault();

            const formData = new FormData(nodForm);
            const body = {
                solicitor_id: formData.get('solicitor_id'),
                solicitor_code: formData.get('solicitor_code'),
                solicitor_name: formData.get('solicitor_name'),
                solicitor_brn: formData.get('solicitor_brn'),
                nod_email: formData.get('nod_email'),
                contact_name: formData.get('contact_name'),
                contact_phone1: formData.get('contact_phone1'),
                contact_phone2: formData.get('contact_phone2'),
                contact_email: formData.get('contact_email'),
                contact_fax: formData.get('contact_fax'),
                contact_address: formData.get('contact_address'),
                status: formData.get('status'),
                bank_guarantee_end_date: formData.get('bank_guarantee_end_date'),
            };

            let url;
            let action;
            if ( document.getElementById('nod-profile-form-action').value == "add" ){
                url = `${API_BASE}/solicitorManage.php?endpoint=add_solicitor`;
                action = "add";
            }
            else {

                url = `${API_BASE}/solicitorManage.php?endpoint=edit_solicitor`;
                action = "update";
            }

            try {
                const result = await fetchAPI(url, body);
                
                if (result.success == true ){
                    const response = JSON.parse(result.response);
                    if (response.error_code == 0) {
                        document.getElementById("nod-form-error-message").innerHTML = `Nod ${action} success`;
                        await loadNodProfileTable();
                    }
                    else {
                        document.getElementById("nod-form-error-message").innerHTML = `Nod ${action} failed: ${response.error_description}`;
                    }
                }

                
            }
            catch(error) {
                document.getElementById("nod-form-error-message").innerHTML = `Nod ${action} failed: ${error}`;
            }
        });
    }, 1000)

    return html;
}