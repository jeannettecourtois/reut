<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Student extends Authenticatable
{
    use HasApiTokens, Notifiable;

    public $incrementing = false; //id isn't a integer that auto-increments
    protected $keyType = 'string'; //the uuid is a string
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

    //in order to use UUIDs

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (!$model->getKey()) {
                $model->{$model->getKeyName()} = (string) Str::uuid();
            }
        });
    }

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
