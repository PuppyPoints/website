create table if not exists `users` (
    `id`          int not null primary key auto_increment,
    `uid`         varchar(255) not null,
    `email`       varchar(255) not null,
    `password`    varchar(255) not null,
    `eHash`       char(8) not null,
    `pname`       varchar(32) not null,
    `dname`       varchar(32) default null,
    `pronouns`    varchar(32) default null,
    `species`     varchar(32) default null,
    `setup`       boolean not null default 0,
    `dob`         datetime not null,

    index(`id`),
    index(`uid`)
)