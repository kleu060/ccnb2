// Page 803, Commission > Extra Commission
import * as bootstrap from 'bootstrap'; // Add this at the top
import { renderExtraEditCommissionModal } from './editExtraCommissionModal.js';
import { loadCommissionExtraTable, loadCommissionEditExtraComissionTable, loadCommissionExtraTeamBonusTable } from './functions/functions.js';
import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../../js/api/fetch-api.js';

export async function renderExtraCommissionTab(activeTab) {
    const html =  `
        <div class="tab-pane fade ${activeTab === 'extra' ? 'show active' : ''}" id="extra-commission-tab" role="tabpanel" aria-labelledby="extra-commission-tab">
            <div class="container-fluid">
                <section id="extra-commission-team-bonus" class="mb-2">
                    <div class="card">
                        <div class="card-body">
                            <h2>Team Bonus</h2>
                            <div class="error-message" id="change-extra-commission-update-team-bonus"></div>
                            <table id="commission-extra-team-bonus-table">
                                <thead></thead>
                                <tbody></tbody>
                            </table>
                        </div>
                    </div>
                </section>
                <section id="commission-setup-section">
                    <div class="card">
                        <div class="card-body">
                            <h2>Extra Commssion</h1>
                            <div class="row">
                                <div class="col-12">
                                    <div class="error-message" id="change-extra-commission-status-message"></div>
                                    <table id="commission-extra-table">
                                        <thead></thead>
                                        <tbody></tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            ` + await renderExtraEditCommissionModal() + `
        </div>
    `;

    setTimeout(async function(){
        await loadCommissionExtraTable();
        await loadCommissionExtraTeamBonusTable();

        const commissionExtraTable = document.getElementById('commission-extra-table');
        
        const editExtraCommissionModalElement = document.getElementById("edit-extra-commission-modal");
        const editExtraCommissionModal = new bootstrap.Modal(editExtraCommissionModalElement);

        commissionExtraTable.addEventListener("click", async(e) => {
            const btnView = e.target.closest('.btn-view-extra-commission');
            if (btnView) {
                document.getElementById('save-extra-commission-btn').style.display = 'none';
                document.getElementById('extra_commission_version_id').innerHTML = btnView.dataset.extraCommissionId;
                document.getElementById('extra_commission_version_name').value = btnView.dataset.extraCommissionName;
                document.getElementById('extra_commission_start_date').value = "";
                document.getElementById('extra_commission_end').value = "";
                document.getElementById('extra_commission_remark').value = btnView.dataset.extraCommissionRemark;

                await loadCommissionEditExtraComissionTable(btnView.dataset.extraCommissionId);

                document.getElementById('edit-extra-commission-modal').querySelectorAll('input, textarea').forEach(el => el.setAttribute('disabled', 'disabled'));

                document.getElementById('save-extra-commission-btn').style.display = 'none';
                editExtraCommissionModal.show();
            }

            const btnEdit = e.target.closest('.btn-edit-extra-commission');
            if (btnEdit) {

                document.getElementById('save-extra-commission-btn').style.display = 'block';

                document.getElementById('extra_commission_version_id').innerHTML = btnEdit.dataset.extraCommissionId;
                document.getElementById('extra_commission_version_name').value = btnEdit.dataset.extraCommissionName;
                document.getElementById('extra_commission_start_date').value = "";
                document.getElementById('extra_commission_end').value = "";
                document.getElementById('extra_commission_remark').value = btnEdit.dataset.extraCommissionRemark;


                await loadCommissionEditExtraComissionTable(btnEdit.dataset.extraCommissionId);
                editExtraCommissionModal.show();
            }

            const btnChangeStatus = e.target.closest('.btn-change-status-extra-commission');
            if ( btnChangeStatus ) {
                const status = btnChangeStatus.parentElement.parentElement.querySelector('.sel-extra-commission-status').value;
                
                const extraVersionId = btnChangeStatus.dataset.extraCommissionId;
                const body = {
                    extraVersionId,
                    status
                };
                const url = `${API_BASE}/commissionManage.php?endpoint=change_extra_commission_version_status`;
                try {
                    const result  = await fetchAPI(url, body);
                    if (result.success == true ) {
                        const response = JSON.parse(result.response);
                        if ( response.error_code == 0 ) {
                            document.getElementById('change-extra-commission-status-message').innerHTML = "Extra commission status updated successfully";
                            await loadCommissionExtraTable();
                        }
                        else {
                            document.getElementById('change-extra-commission-status-message').innerHTML = "Extra commission status update failed: " + response.error_description;
                        }
                    }
                    else {
                            document.getElementById('change-extra-commission-status-message').innerHTML = "Extra commission status update failed: Server Error";
                    }
                }
                catch (error) {
                    document.getElementById('change-extra-commission-status-message').innerHTML = "Extra commission status update failed: Server error " + error;
                }
            } 

            const editExtraCommissionForm = document.getElementById('edit-extra-commission-form');
            editExtraCommissionForm.addEventListener('submit', async(e) => {
                e.preventDefault();
                document.getElementById("edit-extra-commission-error-message").innerHTML = "";

                const formData = new FormData(editExtraCommissionForm);
                const body = {
                    extraVersionId: document.getElementById('extra_commission_version_id').innerHTML,
                    name: formData.get('version_name'),
                    startDate: formData.get('start_date'),
                    endDate: formData.get('end_date'),
                    remark: formData.get('remark'),
                };

                const url = `${API_BASE}/commissionManage.php?endpoint=edit_extra_commission_version`;
                try {
                    const result = await fetchAPI(url, body);
                    if (result.success == true) {
                        const response = JSON.parse(result.response);
                        if (response.error_code == 0) {
                            let commRateBody = {
                                extraVersionDd: document.getElementById('extra_commission_version_id').innerHTML,
                                extraRateTable:[]
                            }
    
                            const tierRows = document.querySelectorAll("#edit-extra-commission-table tbody tr");
                            tierRows.forEach(row => {
                                const tierData = {
                                    callgroup: row.querySelector("[data-callgroup-id]").dataset.callgroupId,
                                    bucket: row.querySelector("[data-bucket-id]").dataset.bucketId,
                                    bracket: row.querySelector("[data-bracket-id]").dataset.bracketId,
                                    rate_normal: row.querySelector(".input_rate_normal").value,
                                    rate_newhire: row.querySelector(".input_rate_newhire").value,
                                    bonus: row.querySelector(".input_bonus").value
                                };
                                commRateBody.extraRateTable.push(tierData);
                            });
                            const urlCommRate = `${API_BASE}/commissionManage.php?endpoint=edit_extra_commission_rate`;
                            const urlCommRateResult = await fetchAPI(urlCommRate, commRateBody);
    
                            if (urlCommRateResult.success == true) {
                                const urlCommRateResponse = JSON.parse(urlCommRateResult.response);
    
                                if ( urlCommRateResponse.error_code == 0 ){
                                    document.getElementById("edit-extra-commission-error-message").innerHTML = "Extra commission updated successfully";
    
                                    await loadCommissionExtraTable();
                                }
                                else {
                                    document.getElementById("edit-extra-commission-error-message").innerHTML = "Extra commission updated failed: " + urlCommRateResponse.error_description;
                                }
                            }
                            else {
                                document.getElementById("edit-extra-commission-error-message").innerHTML = "Extra commission updated failed: server error";
                            }
                        
                        }
                        else {
                            document.getElementById("edit-extra-commission-error-message").innerHTML = "Extra commission updated failed: " + response.error_description;
                        }
                    }

                }
                catch (error) {
                    document.getElementById("edit-extra-commission-error-message").innerHTML = "Error updating Extra Commission " + error;
                }

            });
        });

        const changeExtraCommissionUpdateTeamBonus = document.getElementById('change-extra-commission-update-team-bonus');
        changeExtraCommissionUpdateTeamBonus.addEventListener('click', async(e) => {
            const btn = e.target.closest('.btn-edit-extra-commission-team-bonus');
            if (btn) {
                // edit to change % attain and team bonus amount
            }    
        });

        const commissionExtraTeamBonusTable = document.getElementById('commission-extra-team-bonus-table');
        commissionExtraTeamBonusTable.addEventListener('click', async(e) => {
            const btnEdit = e.target.closest('.btn-edit-extra-commission-team-bonus');
            if (btnEdit) {
                const callgroupId = btnEdit.dataset.extraCommissionCallgroupId
                const row = btnEdit.closest('tr');
                const threshold = row.querySelector('.extra-commission-team-bonus-percent-attain').value;
                const bonus = row.querySelector('.extra-commission-team-bonus-amount').value;

                let body = {
                    callgroupId,
                    threshold,
                    bonus
                };
                const url = `${API_BASE}/commissionManage.php?endpoint=edit_team_bonus_table`;
                try {
                    const result = await fetchAPI(url, body);
                    if ( result.success == true ) {
                        const response = JSON.parse(result.response);
                        if ( response.error_code == 0) {
                            document.getElementById('change-extra-commission-update-team-bonus').innerHTML = "Edit team bonus success";
                        }
                        else {
                            document.getElementById('change-extra-commission-update-team-bonus').innerHTML = "Edit team bonus fail - " + response.error_code + " " + response.error_description;
                        }
                    }
                    else {
                        const response = JSON.parse(result.response);
                        document.getElementById('change-extra-commission-update-team-bonus').innerHTML = "Edit team bonus fail - " + response.error_code + " " + response.error_description;
                    }
                }
                catch ( err ) {
                    document.getElementById('change-extra-commission-update-team-bonus').innerHTML = "Edit team bonus fail - " + err;
                }
            }
        });
        

    }, 1000);

    return html;
}
