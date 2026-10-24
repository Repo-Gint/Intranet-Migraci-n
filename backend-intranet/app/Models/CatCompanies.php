<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatCompanies extends Model
{
    use HasFactory;

    public $timestamps = false;
    public $primaryKey = 'id_companies';
    public $table      = 'cat_companies';

    protected $fillable = [
        'id_companies',
        'id_countries',
        'name',
        'acronym',
        'address',
        'phone',
        'slug',
        'state',
        'municipality',
        'tows'
    ];
}
