import { API_BASE } from '../../../config.js';
import { fetchAPI } from '../../../api/fetch-api.js';

export async function renderEditDistributionProfileModal() {

    let type = "Enterprise";
    let bodyType = {
        type
    };
    const url = `${API_BASE}/getMapping.php`;
    const enterpriseJson = await fetchAPI(url, bodyType);
    const extendedDataMapping = enterpriseJson.ExtendedData;
    const paymentTypeMapping = enterpriseJson.PaymentType;
    const languageMapping = enterpriseJson.Language;
    const frequencyMapping = enterpriseJson.Frequency;
    const regionMapping = enterpriseJson.Region;

    let extendedDataOptions = Object.values(extendedDataMapping).map(data => `
        <option value="${data.ID}">${data.DISPLAY}</option>
    `).join('');

    let paymentTypeOptions = Object.values(paymentTypeMapping).map(data => `
        <option value="${data.ID}">${data.DISPLAY}</option>
    `).join('');

    let languageOptions = Object.values(languageMapping).map(data => `
        <option value="${data.ID}">${data.DISPLAY}</option>
    `).join('');

    let frequencyOptions = Object.values(frequencyMapping).map(data => `
        <option value="${data.ID}">${data.DISPLAY}</option>
    `).join('');

    let regionOptions = Object.values(regionMapping).map(data => `
        <option value="${data.ID}">${data.DISPLAY}</option>
    `).join('');

    const html = `<div class="modal" id="edit-distribution-profile-modal">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h2 id="distribution-profile-modal-heading">Update Distribution Profile</h2>
                        </div>
                        <div class="modal-body">
                            <form id="update-distribution-profile-form">
                                <input type="hidden" name="action" id="edit-dist-action" value="add" />
                                <input type="hidden" name="dist_id" id="edit-dist-id" />
                                <input type="hidden" name="brn_id" id="edit-dist-brn-id" />
                                <div class="mb-1 field-group">
                                    <label>Company Name</label>
                                    <input type="text" name="dist_company_name" id="edit-dist-company-name"/>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Select Account Mgr</label>
                                    <select name="sam_id" id="edit-dist-sam-id" class="form-select-sm">
                                        ${extendedDataOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Payment Type</label>
                                    <select name="payment_type_id" id="edit-dist-payment-id" class="form-select-sm">
                                        ${paymentTypeOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Payment Center</label>
                                    <select name="payment_center_id" id="edit-dist-payment-center-id" class="form-select-sm">
                                        ${regionOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Language</label>
                                    <select name="language_id" id="edit-dist-language-id" class="form-select-sm">
                                        ${languageOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Extended Data</label>
                                    <select name="ext_data_id" id="edit-dist-ext-data-id" class="form-select-sm">
                                        ${extendedDataOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Frequency</label>
                                    <select name="frequency_id" id="edit-dist-frequency-id" class="form-select-sm">
                                        ${frequencyOptions}
                                    </select>
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Emails</label>
                                    <input type="text" name="email" id="edit-dist-email" />
                                </div>
                                <div class="mb-1 field-group">
                                    <label>Contact</label>
                                    <input type="text" name="contact" id="edit-dist-contact"/>
                                </div>
                                <div class="error-message" id="update-distribution-profile-message"></div>
                                <div>
                                    <button type="button" class="btn btn-secondary me-2" data-bs-dismiss="modal" id="">Close</button>
                                    <button type="submit" class="btn btn-primary">Submit</button>

                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>`;

        return html;
};
