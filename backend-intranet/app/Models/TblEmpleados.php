<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TblEmpleados extends Model
{
    use HasFactroy;

    public $timestamps = false;
    public $primaryKey = 'id_employee';
    public $table      = 'tbl_employee';

    protected $fillable = [
        'id_employee',
        'id_departaments',
        'id_termination_reason',
        'id_companies',
        'Code',
        'Name',
        'Paternal',
        'Maternal',
        'busines_mail',
        'photo',
        'active'
    ];
}
