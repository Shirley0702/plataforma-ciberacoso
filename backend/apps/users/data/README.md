# Catálogo de dominios universitarios

`world_universities_and_domains.json` es una copia local del proyecto
[University Domains and Names Data List](https://github.com/Hipo/university-domains-list),
descargada el 6 de octubre de 2026. Se conserva localmente para que el registro
no dependa de la disponibilidad de una API externa.

`ecuador_universities.json` lo completa y corrige para Ecuador: agrega
universidades que faltan allí y actualiza nombres antiguos (por ejemplo, «Escuela
Politécnica del Ejército» es hoy la Universidad de las Fuerzas Armadas ESPE). Si un
dominio está en los dos archivos, vale el de Ecuador. Los dominios se
reunieron el 24 de diciembre de 2026 de los sitios de las universidades, de la lista
de universidades de Ecuador de Wikipedia y del catálogo anterior.

La licencia original está en `UNIVERSITY_DOMAINS_LICENSE.txt`. Los dominios que
todavía no estén en el catálogo pueden agregarse por configuración mediante
`ADDITIONAL_UNIVERSITY_EMAIL_DOMAINS`, sin modificar el código.
