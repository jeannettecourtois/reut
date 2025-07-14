<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Student extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'id',
        'name',
        'surname',
        'email', 
        'status', 
        'role_id',
        'dark_theme', 
        'language',
    ];

    protected $hidden = ['remember_token'];

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function associations()
    {
        return $this->belongsToMany(Association::class, 'associations_students');
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}
