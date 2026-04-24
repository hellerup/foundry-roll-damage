// scripts/dragonbane-extension.js
// Extends the DoDWeaponTest class for Foundry VTT Dragonbane module

console.log("XXXX Hello World! This code runs immediately when the file is loaded.");
// Wait until the system is ready and DoDWeaponTest is available
Hooks.once('ready', () => {

  console.log('[Dragonbane Extension] Im ready!!!');
  // Diagnostic logging to help locate DoDWeaponTest
  console.log('[Dragonbane Extension] CONFIG:', CONFIG);
  console.log('[Dragonbane Extension] CONFIG.Dragonbane:', CONFIG.Dragonbane);
  console.log('[Dragonbane Extension] game.system:', game.system);
  console.log('[Dragonbane Extension] game.dragonbane:', game.dragonbane);

  // Reference the original class (adjust the path if needed)
  const BaseWeaponTest = CONFIG.Dragonbane?.DoDWeaponTest || game.system?.DoDWeaponTest || game.dragonbane?.DoDWeaponTest;

  if (!BaseWeaponTest) {
    console.error('[Dragonbane Extension] DoDWeaponTest class not found! Check the logs above to locate it.');
    return;
  }

  // Extend the class
  class DragonbaneWeaponTestExtension extends BaseWeaponTest {
    // Example: override a method
    rollDamage() {
      // Custom logic before
      const result = super.rollDamage();
      // Custom logic after
      return result;
    }
  }

  // Optionally, replace the original class
  CONFIG.Dragonbane.DoDWeaponTest = DragonbaneWeaponTestExtension;
  console.log('[Dragonbane Extension] DragonbaneWeaponTestExtension registered and loaded');
});

// ...existing code...

// // Ensure the base class is available in the global scope or imported as needed
// class DragonbaneWeaponTestExtension extends DoDWeaponTest {
//   constructor(...args) {
//     super(...args);
//     // Custom initialization here
//   }

//   // Example: override a method
//   rollDamage() {
//     // Custom logic before
//     const result = super.rollDamage();
//     // Custom logic after
//     return result;
//   }
// }

// Register the extension globally (adjust as needed for your module system)
Hooks.on('renderDialogV2', (test, test2, test3, test4) => {
  // You may want to register or replace the class in the system here
  console.log('DragonbaneWeaponTestExtension loaded');
  // Example: game.dragonbane.DragonbaneWeaponTestExtension = DragonbaneWeaponTestExtension;

  console.log(test.options)
  console.log(test)

  // Add custom button
  test.options.buttons = ({
    label: "Custom Action",
    callback: () => {
      console.log("Custom action triggered!");
      // Implement your custom action here
    }
  });
});
