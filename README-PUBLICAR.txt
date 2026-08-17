COMO PUBLICAR NO NETLIFY

1. Acesse https://app.netlify.com/drop e entre na sua conta.
2. Arraste esta pasta completa, já descompactada, para a área de upload.
3. O Netlify executará o build e publicará o site.
4. Em Domain management, personalize o endereço gratuito .netlify.app.
5. Depois da publicação, confirme que estes endereços abrem:
   /robots.txt
   /sitemap.xml

O projeto usa automaticamente a URL de produção fornecida pelo Netlify para
canonical, sitemap e dados estruturados. Se usar domínio próprio, crie no
Netlify a variável NEXT_PUBLIC_SITE_URL com o endereço completo, por exemplo:
https://www.sfengenharia.com.br
