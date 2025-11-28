<?php
// utils/Validator.php

class Validator {
    
    public static function required($value, $fieldName = 'Campo') {
        if (empty($value) && $value !== '0' && $value !== 0) {
            return "$fieldName es requerido";
        }
        return null;
    }

    public static function email($value, $fieldName = 'Email') {
        if (!filter_var($value, FILTER_VALIDATE_EMAIL)) {
            return "$fieldName no es válido";
        }
        return null;
    }

    public static function minLength($value, $min, $fieldName = 'Campo') {
        if (strlen($value) < $min) {
            return "$fieldName debe tener al menos $min caracteres";
        }
        return null;
    }

    public static function maxLength($value, $max, $fieldName = 'Campo') {
        if (strlen($value) > $max) {
            return "$fieldName no debe exceder $max caracteres";
        }
        return null;
    }

    public static function numeric($value, $fieldName = 'Campo') {
        if (!is_numeric($value)) {
            return "$fieldName debe ser numérico";
        }
        return null;
    }

    public static function min($value, $min, $fieldName = 'Campo') {
        if ($value < $min) {
            return "$fieldName debe ser mayor o igual a $min";
        }
        return null;
    }

    public static function max($value, $max, $fieldName = 'Campo') {
        if ($value > $max) {
            return "$fieldName debe ser menor o igual a $max";
        }
        return null;
    }

    public static function inArray($value, $array, $fieldName = 'Campo') {
        if (!in_array($value, $array)) {
            return "$fieldName no es un valor válido";
        }
        return null;
    }

    public static function validate($data, $rules) {
        $errors = [];

        foreach ($rules as $field => $fieldRules) {
            $value = $data[$field] ?? null;

            foreach ($fieldRules as $rule => $params) {
                $error = null;

                if ($rule === 'required') {
                    $error = self::required($value, $params);
                } elseif ($rule === 'email') {
                    if (!empty($value)) {
                        $error = self::email($value, $params);
                    }
                } elseif ($rule === 'minLength') {
                    if (!empty($value)) {
                        $error = self::minLength($value, $params['length'], $params['name']);
                    }
                } elseif ($rule === 'maxLength') {
                    if (!empty($value)) {
                        $error = self::maxLength($value, $params['length'], $params['name']);
                    }
                } elseif ($rule === 'numeric') {
                    if (!empty($value)) {
                        $error = self::numeric($value, $params);
                    }
                } elseif ($rule === 'min') {
                    if (!empty($value)) {
                        $error = self::min($value, $params['min'], $params['name']);
                    }
                } elseif ($rule === 'max') {
                    if (!empty($value)) {
                        $error = self::max($value, $params['max'], $params['name']);
                    }
                } elseif ($rule === 'inArray') {
                    if (!empty($value)) {
                        $error = self::inArray($value, $params['array'], $params['name']);
                    }
                }

                if ($error) {
                    $errors[$field] = $error;
                    break;
                }
            }
        }

        return empty($errors) ? null : $errors;
    }

    public static function sanitize($data) {
        if (is_array($data)) {
            return array_map([self::class, 'sanitize'], $data);
        }
        return htmlspecialchars(strip_tags(trim($data)), ENT_QUOTES, 'UTF-8');
    }
}