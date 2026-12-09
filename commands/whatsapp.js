import {
  SlashCommandBuilder,
  ButtonBuilder,
  ActionRowBuilder,
  EmbedBuilder,
  ButtonStyle
} from 'discord.js';

const WHATSAPP_URL = 'https://wa.me/13467408271';

export const data = new SlashCommandBuilder()
  .setName('whatsapp')
  .setDescription('ADMIN ONLY: Posts the WhatsApp support button in this channel');

export async function execute(interaction) {
  if (!interaction.member.roles.cache.has(process.env.ADMIN_ROLE_ID)) {
    return interaction.reply({
      content: 'No tienes permisos para usar este comando',
      ephemeral: true
    });
  }

  // Link buttons open the URL directly, so no button handler is needed in index.js.
  const button = new ButtonBuilder()
    .setLabel('Contactar por WhatsApp')
    .setStyle(ButtonStyle.Link)
    .setURL(WHATSAPP_URL)
    .setEmoji('💬');

  const row = new ActionRowBuilder().addComponents(button);

  const embed = new EmbedBuilder()
    .setColor('#25D366')
    .setTitle('Soporte del Equipo STC')
    .setDescription('¿Necesitas ayuda? Contacta al equipo de Stocks Trading Club por WhatsApp.\n\nHaz click en el boton de abajo para abrir el chat.')
    .setFooter({ text: 'Soporte de Stocks Trading Club' });

  await interaction.reply({ embeds: [embed], components: [row] });
}
