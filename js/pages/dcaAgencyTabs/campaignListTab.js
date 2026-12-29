import {loadCampaignTable } from './functions/functions.js';
import { API_BASE } from '../../config.js';
import { fetchAPI } from '../../api/fetch-api.js';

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
                    <hr />
                    <div class="mb-2">   
                        <select id="monthSelect" class="form-select form-select-sm w-auto d-inline-block me-1">
                            <option value="">One of last 6 months</option>
                        </select>
                        <button class="btn btn-primary">Download Payment</button>
                    </div>
                    <hr />

                    <div>
                        <button class="btn btn-primary" id="btn-pullback-list">Pullback List</button>
                    </div>

                    <hr />
                    <div>
                        <div class="mt-2 d-flex">
                            <form id="upload-disposition-code-form" enctype="multipart/form-data" class="d-flex">
                                <div class="">
                                    <label>Upload Disposition Code</label>
                                    <input type="file" id="file-disposition-code">
                                </div>
                                <button type="submit" id="btn-disposition-code-upload" class="btn btn-primary mb-0">Upload</button>
                                <div id="upload-disposition-code-form-loading" class="d-none">
                                    <img width="24px" height="24px" src="img/loading.gif"/>
                                </div>
                                <div id="disposition-code-upload-response" class="form-response upload-response-message error-message"></div>
                            </form>
                        </div>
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

        const dcaAgencyCampaignTable = document.getElementById('dca-agency-campaign-table');
        dcaAgencyCampaignTable.addEventListener('click', async (e) => {
            btnDownload = e.target.closest('.btn-download');
            if ( btnDownload ) {
                const url = `${API_BASE}/dcaDispatchManage.php?endpoint=dca_batch_download`;
                const batchId = btnDownload.dataset.batchId;

                btnDownload.innerHTML = "Downloading...";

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
                    btnDownload.innerHTML = "Download";
                });
            }
        });


        const uploadDispositionCodeForm = document.getElementById("upload-disposition-code-form");
        uploadDispositionCodeForm.addEventListener("submit", async (e) => {
            console.log("upload-disposition-code-form submit");
            e.preventDefault();

            document.getElementById("upload-disposition-code-form-loading").classList.remove("d-none");
            
            const dispositionCodeUploadResponse = document.getElementById("disposition-code-upload-response");
            dispositionCodeUploadResponse.classList.remove("invalid");
            dispositionCodeUploadResponse.classList.remove("valid");

            const formData = new FormData();
            const fileInput = document.getElementById("file-disposition-code");
            if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
                alert('Please select a file to upload.');
                document.getElementById("upload-disposition-code-form-loading").classList.add("d-none");            
                return;
            }

            formData.append("file", fileInput.files[0]);

            // Create an AbortController instance
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds

            const url = `${API_BASE}/dcaDispatchManage.php?endpoint=upload_disposition_code`;
            
            try {
                const response = await fetch(url, {
                    method: "POST",
                    body: formData,
                    credentials: "include",
                    signal: controller.signal // Pass the abort signal here
                });
                
                // Clear the timeout if the request completes successfully
                clearTimeout(timeoutId);

                const result = await response.json();
                // const result = await fetchAPI(url, formData);

                const inner = JSON.parse(result.response);
                internalBlackListBulkUploadLoading.classList.add("d-none");
                if ( !result.success ) {

                    if ( inner.error_code == 2) {
                        document.getElementById("expire-container").style.display = "block";
                        //access token expire;
                        setTimeout(function(){
                            document.getElementById("expire-container").style.display = "none";
                            window.location.href="/ccnb2/login?msg=Access token expired";
                        }, 3000);
                    }

                    internalBlacklistBulkUploadResponse.innerHTML = inner.error_description;
                    internalBlacklistBulkUploadResponse.classList.add("invalid");
                    
                    
                }
                else {
                    if ( inner.error_code == 0) {
                        internalBlacklistBulkUploadResponse.innerHTML = "Excel file uploaded successfully";
                        internalBlacklistBulkUploadResponse.classList.add("valid");

                    }
                    else {

                        if ( inner.error_code == 2) {
                            document.getElementById("expire-container").style.display = "block";
                            //access token expire;
                            setTimeout(function(){
                                document.getElementById("expire-container").style.display = "none";
                                window.location.href="/ccnb2/login?msg=Access token expired";
                            }, 3000);
                        }
                        
                        internalBlacklistBulkUploadResponse.innerHTML = inner.error_description;
                        internalBlacklistBulkUploadResponse.classList.add("invalid");
                    }
                }
                console.log(result);

            } catch (error) {
                // Clear timeout to prevent memory leaks
                clearTimeout(timeoutId);
                
                // Hide loading spinner
                internalBlackListBulkUploadLoading.classList.add("d-none");
                // Style the response text as invalid (usually red)
                internalBlacklistBulkUploadResponse.classList.add("invalid");

                if (error.name === 'AbortError') {
                    // User retry notification text
                    internalBlacklistBulkUploadResponse.innerHTML = "The request timed out after 30 seconds. Please try uploading your file again.";
                } else {
                    internalBlacklistBulkUploadResponse.innerHTML = "A network error occurred. Please check your connection and retry.";
                }
                console.error("Upload error details:", error);
            }
            console.log(result);
        })

            
    }, 500);

    return html;
}