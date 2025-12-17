<?php

namespace App\Controller\Api;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class SumController
{
    public function sum(Request $request): Response
    {
        $data = json_decode($request->getContent(), true);

        if (
            !isset($data['a'], $data['b']) ||
            !is_numeric($data['a']) ||
            !is_numeric($data['b'])
        ) {
            return new Response(
                json_encode(['error' => "Both 'a' and 'b' must be numeric."]),
                Response::HTTP_BAD_REQUEST,
                ['Content-Type' => 'application/json']
            );
        }

        return new Response(json_encode(['sum' => $data['a'] + $data['b']]), Response::HTTP_OK, ['Content-Type' => 'application/json']);
    }
}
