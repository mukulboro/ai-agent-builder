# combine related state variables into a single object for easier management.
to manage props passing easier ,combine related state in one like this 
const [agentConfig, setAgentConfig] = useState({
  selectedProfile: "",
  selectedSkills: [],
  selectedLayers: [],
  selectedProvider: "",
});

// To update a field:
setAgentConfig(prev => ({
  ...prev,
  selectedProfile: "newProfileId"
}));


# remove useEffect for data fetching 
 option 1 :using suspense +use hooks
 option2 :use async state managment tools like React query to handle it

 # use Toast instaed of alert
 alert is not good for ui , use toast or show popover message after error /success

 # use ui library like shadcn to follow design principles