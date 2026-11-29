create table if not exists `sessions` (
    `id`        int not null primary key auto_increment,
    `token`     char(32) not null,
    `accId`     int not null,

    index(id),
    index(token)
)
