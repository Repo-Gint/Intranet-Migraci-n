<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatMotivosBaja extends Model
{
    use HasFactory;

    public $timestamps = false;
    public $primaryKey = 'id_termination_reason';
    public $table      = 'cat_termination_reasons';

    protected $fillable = [
        'id_termination_reason',
        'termination_reason',
        'slug'
    ];
}
