// scripts/dragonbane-extension.js
// Extends the DoDWeaponTest class for Foundry VTT Dragonbane module

Hooks.on('renderDialogV2', (dialog, html, data, more) => {
  
  console.log("Dialog rendered:", dialog, html, data);

  const $html = $(html); // Ensure jQuery object
  const footer = $html.find('footer.form-footer');
  if (footer.length) {
    const customBtn = $(`<button type="button" class="custom-action"><i class="fa-solid fa-magic"></i> Roll damage</button>`);
    customBtn.on('click', () => {
      console.log("Custom action triggered!");
      Hooks.call('myCustomDialogAction', dialog, data);
    });
    footer.append(customBtn);
  }
});
