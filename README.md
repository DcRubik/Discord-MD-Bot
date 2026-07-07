# Bot de Discord - Mensaje masivo por consola

Bot que, al escribir un comando en la consola, envía un mensaje directo (DM) a todos los miembros de un servidor de Discord.

## 1. Crear la aplicación del bot

1. Andá a https://discord.com/developers/applications y creá una nueva aplicación.
2. En la sección **Bot**, creá un bot y copiá el **Token** (lo vas a necesitar).
3. En la misma sección **Bot**, activá el intent privilegiado **SERVER MEMBERS INTENT** (Privileged Gateway Intents). Sin esto, el bot no puede listar los miembros.
4. En **OAuth2 > URL Generator**, marcá el scope `bot` y el permiso `Send Messages`, luego usá el link generado para invitar el bot a tu servidor.

## 2. Obtener el ID del servidor (GUILD_ID)

En Discord, activá el "Modo desarrollador" (Ajustes > Avanzado), luego click derecho sobre el servidor > "Copiar ID del servidor".

## 3. Instalar y configurar

```bash
cd discord-bot
npm install
cp .env.example .env
```

Editá el archivo `.env` y completá:
```
BOT_TOKEN=el_token_de_tu_bot
GUILD_ID=el_id_de_tu_servidor
```

## 4. Ejecutar el bot

```bash
npm start
```

Cuando el bot esté conectado, en la misma consola vas a poder escribir:

- `enviar` → envía el mensaje a todos los miembros del servidor.
- `salir` → cierra el bot.

## 5. Personalizar el mensaje

Editá la constante `MENSAJE` en `index.js` con el texto que quieras enviar.

## Notas importantes

- **Rate limits**: el bot espera ~1.2 segundos entre cada DM para evitar que Discord lo limite. Si tenés muchísimos miembros, el proceso puede tardar bastante — no lo interrumpas.
- **DMs cerrados**: algunos usuarios no permiten DMs de miembros del servidor; el bot lo detecta y sigue sin caerse, solo lo reporta en consola.
- **Uso responsable**: mandar mensajes masivos no solicitados puede ir en contra de los Términos de Servicio de Discord si se usa para spam. Usalo para anuncios legítimos del propio servidor donde tenés permisos de administración.
