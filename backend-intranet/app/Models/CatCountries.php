<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatCountries extends Model
{
    use HasFactory;

    public $timestamps = false;
    public $primaryKey = 'id_countries';
    public $table      = 'cat_countries';

    protected $fillable = [
        'id_countries',
        'country',
        'flag',
        'slug',
    ];
}
