// This is the updated code for the Alpha Order Figma plugin with UI

// Function to sort layers alphabetically based on the selected order
function sortLayersAlphabetically(order) {
    const selection = figma.currentPage.selection; // Get selected layers
    if (selection.length === 0) {
      figma.notify('Please select layers to arrange them alphabetically');
      return;
    }
  
    // Create a copy of the selection array since the original is read-only
    const layersToSort = [...selection];
    
    // Sort the layers based on the name (ignoring case)
    layersToSort.sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      return order === "ascending" 
        ? (nameA < nameB ? -1 : nameA > nameB ? 1 : 0)
        : (nameA > nameB ? -1 : nameA < nameB ? 1 : 0);
    });
  
    // Reorder layers in the page
    for (let i = 0; i < layersToSort.length; i++) {
      figma.currentPage.appendChild(layersToSort[i]); // Append in the sorted order
    }
  
    figma.notify(`Layers arranged ${order === "ascending" ? "ascending" : "descending"}`);
  }
  
  // Listen to the message from the UI and execute the sorting
  figma.ui.onmessage = (msg) => {
    if (msg.order) {
      sortLayersAlphabetically(msg.order);
    }
    // Don't automatically close the plugin - let the user close it manually
  };
  
  // Show the UI using the external ui.html file with theme colors enabled
  figma.showUI(__html__, { width: 300, height: 300, themeColors: true });
  