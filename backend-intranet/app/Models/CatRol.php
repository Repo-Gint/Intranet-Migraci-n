<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatRol extends Model
{
    use HasFactory;

    public $timestamps = false;
    public $primaryKey = 'id_rol';
    public $table      = 'cat_rol';

    protected $fillable = [
        'id_rol',
        'roles',
        'description'
    ];
}
