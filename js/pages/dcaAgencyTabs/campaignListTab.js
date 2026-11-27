import {loadCampaignTable } from './functions/functions.js';

export async function renderCampaignListTab() {

    const html =  `
        <div class="tab-pane fade show active" id="campaign-list-tab" role="tabpanel" aria-labelledby="campaign-setup-tab">
            <div class="card">
                <div class="card-body">
                    <div class="row mb-2">
                        <div class="col">
                            <button class="btn btn-primary" id="btn-dca-agency-download-list">Download List</button>
                            <button class="btn btn-primary" id="btn-upload-disposition">Upload Disposition</button>
                        </div>
                    </div>
                    <table id="dca-agency-campaign-table">
                    </table>

                    <div class="mb-2">   
                        <select id="monthSelect" class="form-select form-select-sm w-auto d-inline-block me-1">
                            <option value="">One of last 6 months</option>
                        </select>
                        <button class="btn btn-primary">Download Payment</button>
                    </div>

                    <div>
                        <button class="btn btn-primary">Pullback List</button>
                    </div>
                </div>
            </div>
        </div>`;

    
    setTimeout( async function(){
        await loadCampaignTable();

        const select = document.getElementById('monthSelect');
        const now = new Date();

        // Loop from 5 months ago up to the current month (0)
        for (let i = 5; i >= 0; i--) {
            // Set day to 1 to avoid overflow issues (e.g., March 31 minus 1 month)
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            
            const year = d.getFullYear();
            // getMonth() is 0-indexed, so add 1 and pad with a leading zero
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const formatted = `${year}-${month}`;

            const option = document.createElement('option');
            option.value = formatted;
            option.textContent = formatted;
            select.appendChild(option);
        }

        const btnDcaAgencyDownloadList = document.getElementById('btn-dca-agency-download-list');
        btnDcaAgencyDownloadList.addEventListener('click', async (e) => {
        
        });
    }, 500);

    return html;
}