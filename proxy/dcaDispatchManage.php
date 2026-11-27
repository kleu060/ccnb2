<?php

include_once('config.php');
require_once "../lib/auth.php";
require_once "../lib/ProxyClient.php";
require_once    '../lib/classes/ConstMapping.php';

$endpoint = $_GET['endpoint'] ?? '';
$client = new ProxyClient();


switch ($endpoint) {
    case "list_dca_batch";
        // $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "list_batch",
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "show_assigned_dca_for_batch";
        // $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "batch_id" => $input["batchId"],
            "action" => "list_batch",
        ];

        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    case "dca_batch_download";

        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "init",
            "batch_id" => $input["batchId"],
        ];

        $initResultJson = $client->get("/dunningcampaign/dca_batch_download.php", $token, $data, true);
        $initResult = json_decode($initResultJson, true);
        if ($initResult["success"] == 1 ){
            $initResponseArray = json_decode($initResult["response"], true);
            
            $id = $initResponseArray["id"];
            $fileData = [
                "action" => "getcontent",
                "id" => $id,
                
            ];
            $count = 0;
            $errCode = 5;
            $fileDownloadResponse = null;
            $MAX_TIMEOUT = 10;
            while ($errCode == 5 && $count < $MAX_TIMEOUT) {
                $fileDownloadResponse = json_decode($client->get("/dunningcampaign/dca_batch_download.php", $token, $fileData), true);
                $fileDownloadResponseArray = json_decode($fileDownloadResponse["response"], true);
                $errCode = $fileDownloadResponseArray["error_code"];
                sleep(5);

                $count ++;
            }

            if ( $count >= $MAX_TIMEOUT ){
                $return = [
                    "success" => false,
                    "response" => [
                        "error_description" => "Download file timeout"
                    ]   
                ];
                echo json_encode($return);
                return;
            }

            if ( $fileDownloadResponse["success"] == 1 ) {
                $fileDownloadResponseArray = json_decode($fileDownloadResponse["response"], true);

                $filename = "dca_batch_".$id."_".date("YmdHis").".xlsx";

                $excelFileName = sys_get_temp_dir()."/". $filename;
                $result = file_put_contents($excelFileName, base64_decode($fileDownloadResponseArray["filecontent"]));
                if ($result !== false ) {
                    $return = [
                        "success" => true,
                        "response" => $filename
                    ];
                    echo json_encode($return);
                    return;
                }

            }

        }
        break;

    case "list_dca_agency_batch";
        // $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "list_dca_batch",
        ];
        echo $client->get("/dunningcampaign/dca_dispatch_manage.php", $token, $data, true);
        break;

    
    default:
        http_response_code(404);
        echo json_encode([
            "error" => "Unknown endpoint"
        ]);
}