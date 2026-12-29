<?php

include_once('config.php');
require_once "../lib/auth.php";
require_once "../lib/ProxyClient.php";
require_once    '../lib/classes/ConstMapping.php';

$endpoint = $_GET['endpoint'] ?? '';
$client = new ProxyClient();


switch ($endpoint) {
    case "list_dca_schedule";
        // $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "list_schedule",
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "dca_schedule_download";        //page 602 dca schedule download
        $input = json_decode(file_get_contents('php://input'), true);

        $data = [
            "action" => "init",
            "type" => "dca_schedule",
            "schedule_id" => $input["scheduleId"],
            
        ];

        $filename = "dca_schedule_download_".$input["scheduleId"]."_".date("YmdHis")."_".rand(1000, 9999).".xlsx";
        $response = $client->downloadFile("/dunningcampaign/download.php", $token, $data , $filename, "dca_schedule_download_".$input["scheduleId"]);
        
        echo json_encode($response);
        break;

    case "show_assigned_dca_for_batch";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "schedule_id" => $input["scheduleId"],
            "action" => "show_assigned_dca",
        ];

        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "dca_batch_download";      // Page 608

        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "init",
            "batch_id" => $input["batchId"],
            "type" => "dca_batch"
        ];

        $filename = "dca_batch_download_".$input["batchId"]."_".date("YmdHis")."_".rand(1000, 9999).".xlsx";
        $response = $client->downloadFile("/dunningcampaign/download.php", $token, $data , $filename, "dca_batch_download_".$input["batchId"]);
        
        echo json_encode($response);
        break;

    case "list_dca_batch";  // page 608
        // $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "list_dca_dispatch_batch"
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "start_manual_dispatch";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "start_dispatch",
            "campaign_id" => $input['campaignId'],
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "submit_manual_dispatch";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "submit_dispatch",
            "campaign_id" => $input["campaign_id"],
            "dca_list" => json_encode($input["dca_list"]),
        ];
        echo $client->post("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "upload_disposition_code";
        // read file binary and base64 encode it

        $tmpPath = $_FILES['file']['tmp_name'];
        $originalName = $_FILES['file']['name'] ?? 'upload.bin';
        $mime = $_FILES['file']['type'] ?? 'application/octet-stream';
        $size = $_FILES['file']['size'] ?? 0;

        $binary = file_get_contents($tmpPath);
        if ($binary === false) {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to read uploaded file']);
            break;
        }

        $base64 = base64_encode($binary);

        
        $data = [
            "filecontent" => $base64,
            "filename" => $originalName
        ];
        echo $client->post("/dunningcampaign/disposition_code_upload.php", $token, $data);
        break;

    case "view_ptp_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "view_ptp_info",
            "acc_code" => $input['accCode'],
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;
    
    case "update_ptp_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "update_ptp_info",
            "acc_code" => $input['accCode'],
            "ptp_date" => $input['ptpDate'],
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;
    default:
        http_response_code(404);
        echo json_encode([
            "error" => "Unknown endpoint"
        ]);
}