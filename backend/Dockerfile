FROM php:8.3-apache

RUN apt-get update \
    && apt-get install -y --no-install-recommends libonig-dev \
    && docker-php-ext-install pdo pdo_mysql mbstring \
    && rm -rf /var/lib/apt/lists/* \
    && a2enmod rewrite headers

COPY composer.json /var/www/html/composer.json
COPY apache.conf /etc/apache2/sites-available/000-default.conf
COPY public/ /var/www/html/public/

RUN chown -R www-data:www-data /var/www/html \
    && printf "memory_limit=256M\nupload_max_filesize=20M\npost_max_size=20M\nsession.gc_maxlifetime=2592000\n" > /usr/local/etc/php/conf.d/tuapp.ini

WORKDIR /var/www/html
