<?php

include_once('config.php');
require_once "../lib/auth.php";
require_once "../lib/ProxyClient.php";
require_once    '../lib/classes/ConstMapping.php';

$endpoint = $_GET['endpoint'] ?? '';
$client = new ProxyClient();


switch ($endpoint) {
    case "search_brn";      // Page 301
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "301searchbrn",
            "brn" => trim($input["brn"]),
            "allrows" => $input["allrows"] ?? 0
        ];
        echo $client->get("/enterprise/search.php", $token, $data, true);
        break;

    case "download_enterprise_acc";         // Page 301
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "init",
            "brn" => trim($input["brn"])
        ];

        $initResultJson =  $client->get("/enterprise/enterprise301_acc_download.php", $token, $data, true);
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
                $fileDownloadResponse = json_decode($client->get("/enterprise/enterprise301_acc_download.php", $token, $fileData), true);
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

                $filename = "acc_list_".$id."_".date("YmdHis").".xlsx";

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

    case "update_extended_data";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "update_ext_data",
            "acc_id" => $input["accId"],
            "ext_data_id" => $input["extDataId"],
        ];
        echo $client->post("/enterprise/update.php", $token, $data, true);
        break;
    case "account_hierarchy";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "302acchierarchy",
            "acc_id" => $input["accId"],
        ];
        echo $client->get("/enterprise/search.php", $token, $data, true);
        break;

    case "list_credit_account_manager";     // Page 304
        $data = [
            "action" => "304list_cam",
        ];

        echo $client->get("/enterprise/enterprise_manage.php", $token, $data, true);
        break;
    case "add_credit_account_manager";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "304add_cam",
            "name" => $input["name"],
            "fullname" => $input["full_name"],
            "email" => $input["email"],
            "phone" => $input["phone"]
        ];
        echo $client->post("/enterprise/enterprise_manage.php", $token, $data, true);
        break;

    case "edit_credit_account_manager";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "304edit_cam",
            "cam_id" => $input["entity_id"],
            "name" => $input["name"],
            "fullname" => $input["full_name"],
            "email" => $input["email"],
            "phone" => $input["phone"]
        ];
        echo $client->post("/enterprise/enterprise_manage.php", $token, $data, true);
        break;

    case "list_sales_account_manager";
    
        $data = [
            "action" => "304list_sam",
        ];

        echo $client->get("/enterprise/enterprise_manage.php", $token, $data, true);
        break;

    case "add_sales_account_manager";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "304add_sam",
            "name" => $input["name"],
            "fullname" => $input["full_name"],
            "email" => $input["email"],
            "phone" => $input["phone"]
        ];
        echo $client->post("/enterprise/enterprise_manage.php", $token, $data, true);
        break;

    case "edit_sales_account_manager";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "304edit_sam",
            "sam_id" => $input["entity_id"],
            "name" => $input["name"],
            "fullname" => $input["full_name"],
            "email" => $input["email"],
            "phone" => $input["phone"]
        ];
        echo $client->post("/enterprise/enterprise_manage.php", $token, $data, true);
        break;
    
    case "get_brn_and_dist_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "303brninfo",
            "brn" => trim($input["brn"]),
        ];
        echo $client->get("/enterprise/search.php", $token, $data, true);
        break;

    case "add_brn_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "303addbrn",
            "brn" => $input["brn"],
            "company_name" => $input["company_name"],
            "social_num" => $input["socialNum"] ?? "",
            "cam_id" => $input["cam_id"]
        ];
        echo $client->post("/enterprise/update.php", $token, $data, true);
        break;

    case "update_brn_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "303updatebrn",
            "id" => $input["brn_id"],
            "brn" => $input["brn"],
            "company_name" => $input["company_name"],
            "social_num" => $input["socialNum"] ?? "",
            "cam_id" => $input["cam_id"]
        ];
        echo $client->post("/enterprise/update.php", $token, $data, true);
        break;

    case "add_dist_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "303adddist",
            "brn_id" => $input["brn_id"],
            "dist_company_name" => $input["dist_company_name"],
            "sam_id" => $input["sam_id"],
            "payment_type_id" => $input["payment_type_id"],
            "payment_center_id" => $input["payment_center_id"],
            "language_id" => $input["language_id"],
            "ext_data_id" => $input["ext_data_id"],
            "frequency_id" => $input["frequency_id"],
            "email" => $input["email"],
            "contact" => $input["contact"],
        ];
        echo $client->post("/enterprise/update.php", $token, $data, true);
        break;

    case "update_dist_info";
        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "303updatedist",
            "dist_id" => $input["dist_id"],
            "dist_company_name" => $input["dist_company_name"],
            "sam_id" => $input["sam_id"],
            "payment_type_id" => $input["payment_type_id"],
            "payment_center_id" => $input["payment_center_id"],
            "language_id" => $input["language_id"],
            "ext_data_id" => $input["ext_data_id"],
            "frequency_id" => $input["frequency_id"],
            "email" => $input["email"],
            "contact" => $input["contact"],
        ];
        echo $client->post("/enterprise/update.php", $token, $data, true);
        break;

    case "download_enterprise_distribution_list";

        $input = json_decode(file_get_contents('php://input'), true);
        $data = [
            "action" => "init",
        ];

        $initResultJson = $client->get("/enterprise/enterprise303_dist_download.php", $token, $data, true);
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
                $fileDownloadResponse = json_decode($client->get("/enterprise/enterprise303_dist_download.php", $token, $fileData), true);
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
        return;
    default:
        http_response_code(404);
        echo json_encode([
            "error" => "Unknown endpoint"
        ]);
}